import assert from 'node:assert/strict'
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { chromium } from 'playwright'
import { preview } from 'vite'

const sitemap = await readFile('dist/sitemap.xml', 'utf8')
const urls = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g), match => new URL(match[1]))
assert(urls.some(url => url.pathname === '/'), 'Missing homepage in sitemap')
const browser = await chromium.launch()
const server = await preview({ preview: { host: '127.0.0.1', port: 0, open: false } })
const origin = `http://127.0.0.1:${server.httpServer.address().port}`

try {
    const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, reducedMotion: 'reduce' })
    await page.route('**/*', route => new URL(route.request().url()).origin === origin ? route.continue() : route.abort())
    // Keep Vite's empty shell intact until all routes have rendered.
    const files = new Map()
    for (const url of [...urls, null]) {
        const path = url?.pathname ?? '/404'
        await page.goto(origin + path)
        await page.locator('main h1').waitFor()
        await page.locator(url ? '#page-schema' : 'meta[name="robots"][content^="noindex"]').waitFor({ state: 'attached' })
        assert.equal(await page.locator('h1').count(), 1, path)
        assert.equal(await page.locator('link[rel="canonical"]').evaluateAll(links => links.map(link => link.href)).then(links => links.join()), url?.href ?? '', path)
        await page.evaluate(async () => {
            await document.fonts.ready
            for (const animation of document.getAnimations()) {
                if (animation.effect.getComputedTiming().endTime !== Infinity) animation.finish()
            }
        })
        await page.waitForFunction(() => getComputedStyle(document.querySelector('#root > div > div')).opacity === '1')
        // Lazy chunks inject their stylesheet with the preview server's origin;
        // left absolute, the deployed page asks the visitor's own machine for
        // /assets/Motus-*.css and paints the demos unstyled.
        // React also sets `muted` as a property, so it never reaches the
        // serialized HTML; without the attribute the browser refuses to
        // autoplay and the first video frame only paints after hydration.
        const html = (await page.content())
            .replace(/http:\/\/127\.0\.0\.1:\d+/g, '')
            .replace(/<video (?![^>]*\bmuted\b)/g, '<video muted ')
        files.set(path === '/' ? 'dist/index.html' : `dist${path}.html`, html)
        if (url && path !== '/') await socialCard(page, path)
    }
    for (const [file, html] of files) {
        await mkdir(dirname(file), { recursive: true })
        await writeFile(file, html)
        console.log('Rendered', file)
    }
} finally {
    await browser.close()
    server.httpServer.close()
}

async function socialCard(page, path) {
    const image = new URL(await page.locator('meta[property="og:image"]').getAttribute('content'))
    const name = await page.locator('meta[property="og:image:alt"]').getAttribute('content')
    const motus = path === '/projects/motus'
    const caption = {
        '/projects': 'Selected work by Sarfaraz',
        '/projects/motus': 'Offline gym management software',
        '/build-notes': 'Layout, project filters and a printable resume',
        '/time-machine': 'Two versions of my React portfolio',
    }[path]
    await page.setContent(`<style>
        @font-face {font-family:Inter;src:url(/fonts/inter-latin.woff2)}
        body {margin:0;padding:68px;background:#f8f8f6;color:#161718;font:30px Inter;overflow:hidden}
        header {border-bottom:1px solid #bbb;padding-bottom:26px;letter-spacing:-1px}
        section {height:425px;display:flex;flex-direction:column;justify-content:center;width:${motus ? 440 : 950}px}
        h1 {font:normal 106px/1 Inter;letter-spacing:-6px;margin:0 0 30px}
        p {color:#53555a;margin:0;line-height:1.4}
        aside {position:absolute;left:525px;top:174px;width:640px}
        aside img {width:100%;border-radius:12px;box-shadow:0 12px 32px #0002}
    </style><header>sarfaraz.fyi</header><section>
        ${motus ? '<img src="/images/motus.svg" width="72" style="margin-bottom:24px"><aside><img src="/images/motus-dashboard.webp"></aside>' : ''}
        <h1>${name}</h1><p>${caption}</p></section>`)
    await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all([...document.images].map(img => img.decode()))
    })
    await page.screenshot({ path: `dist${image.pathname}`, quality: 92 })
}
