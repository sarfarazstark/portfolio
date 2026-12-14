import assert from 'node:assert/strict'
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
    await page.pdf({
        path: 'public/resume.pdf',
        format: 'A4',
        printBackground: true,
        tagged: true,
    })
} finally {
    await browser.close()
}
