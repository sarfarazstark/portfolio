import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ChevronsLeftRight } from 'lucide-react'
import { useSeo } from '@/hooks/useSeo'
import { SectionHeader } from '@/components/ui/sheet'

const source = 'https://github.com/sarfarazstark/portfolio'

function PageHeading({ title }: { title: string }) {
    return (
        <header className="hl px-4 py-6 sm:px-6">
            <Link to="/" className="mb-3 inline-flex items-center gap-1 font-mono text-xs text-muted-foreground hover:text-foreground">
                <ArrowLeft size={14} /> Back to home
            </Link>
            <h1 className="text-2xl leading-[1.25] tracking-[-0.01em]">{title}</h1>
        </header>
    )
}

export function TimeMachine() {
    const [split, setSplit] = useState(50)
    useSeo({
        title: 'Portfolio Time Machine: Two React Designs | Sarfaraz',
        description: 'Compare two versions of my React and TypeScript portfolio side by side. Drag the divider to see what changed or browse the source for each version.',
        path: '/time-machine',
    })

    return (
        <main className="mx-auto max-w-215 px-3 py-7">
            <div className="sheet-frame bg-background">
                <PageHeading title="Portfolio time machine" />
                <figure>
                    <figcaption className="flex flex-wrap justify-between gap-2 px-4 py-4 font-mono text-xs sm:px-6">
                        <a className="underline underline-offset-4" href={`${source}/tree/v1`}>v1 · March 2026</a>
                        <a className="underline underline-offset-4" href={source}>v2 · December 2026</a>
                    </figcaption>
                    <div className="relative aspect-video overflow-hidden focus-within:ring-2 focus-within:ring-foreground">
                        <img className="size-full" src="/images/portfolio.webp" alt="Portfolio v2" />
                        <img className="absolute inset-0 size-full" src="/images/portfolio-v1.webp" alt="Portfolio v1" style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }} />
                        <div className="absolute inset-y-0 w-0.5 bg-white shadow-[0_0_4px_black]" style={{ left: `${split}%` }}>
                            <span className="absolute top-1/2 grid size-10 -translate-1/2 place-items-center rounded-full bg-white text-black shadow-md">
                                <ChevronsLeftRight size={20} />
                            </span>
                        </div>
                        <input
                            type="range"
                            aria-label="Compare portfolio versions"
                            aria-valuetext={`${split}% version 1, ${100 - split}% version 2`}
                            className="absolute inset-0 size-full cursor-ew-resize opacity-0"
                            value={split}
                            onChange={(event) => setSplit(event.currentTarget.valueAsNumber)}
                        />
                    </div>
                </figure>
                <p className="px-4 py-5 text-sm leading-relaxed text-muted-foreground sm:px-6">
                    Drag the divider or use the arrow keys to compare the two homepages. Both use React and TypeScript. For v2, I put the sections on a single sheet and added a printable resume. The dates above link to the source for each version.
                </p>
            </div>
        </main>
    )
}

export function BuildNotes() {
    useSeo({
        title: 'Building My Portfolio: Layout, Filters and PDF Resume | Sarfaraz',
        description: 'How I designed the responsive layout, changed the animation when filtering projects and used Playwright to print a one-page resume from HTML.',
        path: '/build-notes',
    })
    return (
        <main className="mx-auto max-w-215 px-3 py-7">
            <div className="sheet-frame bg-background text-sm leading-relaxed">
                <PageHeading title="Build notes" />
                <SectionHeader>One sheet</SectionHeader>
                <p className="hl px-4 py-5 sm:px-6">
                    I use thin rules and shared margins to separate sections. That leaves more room for project screenshots. On smaller screens the images sit above the descriptions so neither has to shrink into a narrow column.
                </p>
                <SectionHeader>Why the images wait</SectionHeader>
                <p className="hl px-4 py-5 sm:px-6">
                    Filtering projects used to move screenshots up and sideways at once. They seemed to curve across the page. Now the rows close the gaps first, then the images change sides. Try filtering by{' '}
                    <Link className="underline underline-offset-4" to="/projects?tech=nextjs">Next.js</Link>.
                </p>
                <SectionHeader>A resume that fits</SectionHeader>
                <p className="hl px-4 py-5 sm:px-6">
                    The resume starts as HTML and CSS. At build time, Playwright opens it in Chromium and prints it to a single A4 page. The download buttons serve the finished PDF directly.
                </p>
                <div className="flex flex-wrap gap-5 px-4 py-5 font-mono text-xs underline underline-offset-4 sm:px-6">
                    <Link to="/time-machine">Compare versions</Link>
                    <a href={source}>Source on GitHub</a>
                </div>
            </div>
        </main>
    )
}
