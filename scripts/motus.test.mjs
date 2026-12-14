import assert from 'node:assert/strict'
import { chromium } from 'playwright'
import { preview } from 'vite'

const server = await preview({ preview: { host: '127.0.0.1', port: 0 } })
try {
    const browser = await chromium.launch()
    try {
        const page = await browser.newPage()
        page.setDefaultTimeout(4000)
        await page.goto(new URL('/projects/motus', server.resolvedUrls.local[0]).href)
        const click = name => page.getByRole('button', { name, exact: true }).click()
        await click('Go offline')
        await click('+30 min')
        await click('Scan at 08:30')
        await page.getByText(/Duplicate.*30 min ago/).waitFor()
        await page.getByRole('slider', { name: /Advance/ }).press('Home')
        await click('Scan at 08:31')
        await click('Reconnect')
        await page.getByText('1 local row · 08:31').waitFor()
        assert.equal(await page.getByText('Server-only app').locator('strong').innerText(), '08:00')
        await click('₹1,800')
        await page.getByText('₹1,500 applied · ₹300 in credit').waitFor()
    } finally {
        await browser.close()
    }
} finally {
    server.httpServer.close()
}
