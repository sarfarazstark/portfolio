import assert from 'node:assert/strict'
import { writeFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const browser = await chromium.launch()
try {
    const page = await browser.newPage()
    // Serve the template, JSON and fonts locally without starting a web server.
    await page.route('http://resume.local/**', (route) => {
        const { pathname } = new URL(route.request().url())
        return route.fulfill({ path: pathname.slice(1) })
    })
    await page.emulateMedia({ media: 'print' })
    await page.goto('http://resume.local/resume/index.html')
    await page.locator('#resume h1').waitFor()
    await page.evaluate(() => document.fonts.ready)
    assert(await page.locator('.print-btn').isHidden(), 'Missing print styles')
    const pdf = await page.pdf({
        format: 'A4',
        printBackground: true,
        tagged: true,
    })
    // Chromium writes one uncompressed /Page dictionary per printed sheet.
    const pages = pdf.toString('latin1').match(/\/Type\s*\/Page\b/g)
    assert(pages?.length === 1, 'Resume must fit on one A4 page. Shorten the content before exporting.')
    await writeFile('public/resume.pdf', pdf)
} finally {
    await browser.close()
}
