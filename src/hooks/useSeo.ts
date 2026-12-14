import { useEffect } from 'react'

const site = 'https://sarfaraz.fyi'
const pages = {
    '/': ['Sarfaraz, full stack developer', 'ProfilePage'],
    '/projects': ['Web and desktop projects', 'CollectionPage'],
    '/projects/motus': ['Motus', 'TechArticle'],
    '/build-notes': ['Build notes', 'TechArticle'],
    '/time-machine': ['Portfolio time machine', 'WebPage'],
} as const

type Metadata = { title: string; description: string; path: keyof typeof pages | null }

export function useSeo({ title, description, path }: Metadata) {
    useEffect(() => {
        document.title = title
        const meta = (key: string, value: string) => {
            const attr = key.startsWith('og:') ? 'property' : 'name'
            document.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`)!.content = value
        }
        meta('description', description)
        meta('robots', path ? 'index, follow, max-image-preview:large' : 'noindex, follow')
        const [name, type] = pages[path ?? '/']
        const image = site + (path && path !== '/' ? `/og/${path.split('/').pop()}.jpg` : '/og-image.jpg')
        for (const prefix of ['og', 'twitter']) {
            meta(`${prefix}:title`, title)
            meta(`${prefix}:description`, description)
            meta(`${prefix}:image`, image)
            meta(`${prefix}:image:alt`, name)
        }
        meta('og:type', type === 'TechArticle' ? 'article' : path === '/' ? 'profile' : 'website')
        document.querySelector('#page-schema')?.remove()
        document.querySelector('link[rel="canonical"]')?.remove()
        document.querySelector('meta[property="og:url"]')?.remove()
        if (!path) return

        const url = site + path
        const canonical = document.createElement('link')
        canonical.rel = 'canonical'
        canonical.href = url
        const ogUrl = document.createElement('meta')
        ogUrl.setAttribute('property', 'og:url')
        ogUrl.content = url
        const trail = [['Home', `${site}/`]]
        if (path === '/projects/motus') trail.push(['Projects', `${site}/projects`])
        trail.push([name, url])
        const person = { '@id': `${site}/#person` }
        const schema = document.createElement('script')
        schema.type = 'application/ld+json'
        schema.id = 'page-schema'
        schema.textContent = JSON.stringify({
            '@context': 'https://schema.org',
            '@graph': [
                {
                    '@type': type, name, url, description, image, author: person,
                    headline: type === 'TechArticle' ? title.split(' | ')[0] : undefined,
                    mainEntity: path === '/' ? person : undefined,
                    about: path === '/projects/motus' ? {
                        '@type': 'SoftwareApplication', name: 'Motus', applicationCategory: 'BusinessApplication',
                    } : undefined,
                },
                ...(path === '/' ? [] : [{
                    '@type': 'BreadcrumbList',
                    itemListElement: trail.map(([label, item], i) => ({
                        '@type': 'ListItem', position: i + 1, name: label, item,
                    })),
                }]),
            ],
        }).replaceAll('<', '\\u003c')
        document.head.append(canonical, ogUrl, schema)
    }, [title, description, path])
}
