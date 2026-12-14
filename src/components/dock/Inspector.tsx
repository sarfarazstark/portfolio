import { X } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import './Inspector.css'

const sections = [
    ['train', 'HomePage', 'The banner uses a muted inline video. Object-fit crops the edges as the sheet narrows.'],
    ['home', 'Hero', 'The portrait fades in from 94% scale over half a second. The ASCII wheel sits outside the text flow so it cannot push the buttons down.'],
    ['about', 'About', 'Short labels in the biography mark where to place inline icons. The text lives in portfolio.json.'],
    ['connect', 'Connect', 'The social links and resume use the same profile data as the rest of the page. The build generates the downloadable PDF.'],
    ['work', 'Experience', 'Each role comes from a record in portfolio.json. React keeps the interaction state separate from the job descriptions.'],
    ['projects', 'ProjectGrid', 'Alternating rows swap the image and text on desktop. On the full projects page, rows move vertically before the panels slide sideways.'],
    ['skills', 'Skills', 'Each group maps skills to reusable chips. The chips wrap onto new lines as space runs out.'],
    ['education', 'Education', 'The page passes education records into this section. The shared section header keeps its title aligned with Skills.'],
    ['activity', 'Activity', 'The build saves contribution data locally. Only the calendar scrolls horizontally, keeping weekday labels in place.'],
    ['contact', 'Footer', 'The email link reuses the rolling button from Hero. A short video replaces a heavier animated GIF.'],
    ['name', 'NameBanner', 'The lettering uses inline SVG so it can scale with the sheet.'],
    ['credit', 'Footer', 'The credit and contact rows share a component but have separate section boundaries.'],
] as const

function measure(section: HTMLElement) {
    const content = section.firstElementChild ?? section
    const text = section.querySelector('h1,h2,h3,p,a') ?? content
    const font = getComputedStyle(text)
    return {
        Size: `${section.offsetWidth} × ${section.offsetHeight} px`,
        Type: `${font.fontFamily.split(',')[0]} · ${font.fontSize} / ${font.lineHeight}`,
        'Content padding': getComputedStyle(content).padding,
    }
}

export default function Inspector({ onExit }: { onExit: (value: false) => void }) {
    const dialog = useRef<HTMLDialogElement>(null)
    const [selected, select] = useState<{
        metrics: { Size: string; Type: string; 'Content padding': string }
        note: string
        name: string
    }>()

    useEffect(() => {
        function escape(event: KeyboardEvent) {
            if (event.key === 'Escape' && !dialog.current?.open) onExit(false)
        }
        window.addEventListener('keydown', escape)
        return () => window.removeEventListener('keydown', escape)
    }, [onExit])

    const file = selected?.name === 'HomePage' ? 'pages/HomePage'
        : selected?.name === 'ProjectGrid' ? 'components/sections/Projects/ProjectGrid'
        : `components/sections/${selected?.name}`

    return <>
        {sections.map(([id, name, note]) => {
            const section = document.getElementById(id)
            if (!section) return null
            return createPortal(
                <button type="button" aria-label={`Inspect ${name}`} aria-haspopup="dialog"
                    className="inspect-target group absolute inset-0 z-40 cursor-crosshair border border-dashed border-blue-500/70 hover:bg-blue-500/10 focus-visible:bg-blue-500/10"
                    onClick={() => {
                        select({ name, note, metrics: measure(section) })
                        dialog.current?.showModal()
                    }}>
                    <span className="absolute top-0 right-0 rounded-bl bg-blue-700 px-2 py-1 font-mono text-xs text-white pointer-fine:opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100">
                        {`<${name} />`}
                    </span>
                </button>, section, id)
        })}
        {createPortal(
            <dialog ref={dialog} aria-labelledby="inspect-title"
                onClick={(event) => {
                    if (event.target !== event.currentTarget) return
                    const bounds = event.currentTarget.getBoundingClientRect()
                    const { clientX: x, clientY: y } = event
                    if (x < bounds.left || x > bounds.right || y < bounds.top || y > bounds.bottom) {
                        event.currentTarget.close()
                    }
                }}
                className="m-auto w-96 max-w-[92vw] rounded-xl bg-background p-5 text-sm text-foreground shadow-xl ring-1 ring-border backdrop:bg-black/40">
                <form method="dialog" className="flex items-center justify-between">
                    <h2 id="inspect-title" className="font-mono text-base">{`<${selected?.name} />`}</h2>
                    <button aria-label="Close inspector" className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-button">
                        <X size={18} aria-hidden="true" />
                    </button>
                </form>
                <p className="my-4 leading-relaxed">{selected?.note}</p>
                <dl className="mb-4 divide-y divide-border font-mono text-xs">
                    {Object.entries(selected?.metrics ?? {}).map(([key, value]) => (
                        <div key={key} className="flex justify-between gap-3 py-2">
                            <dt className="shrink-0 text-muted-foreground">{key}</dt>
                            <dd className="text-right">{value}</dd>
                        </div>
                    ))}
                </dl>
                <a className="underline underline-offset-4" href={`https://github.com/sarfarazstark/portfolio/blob/main/src/${file}.tsx`} target="_blank" rel="noreferrer">View source on GitHub ↗</a>
            </dialog>, document.body)}
    </>
}
