import { useRef, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import type { Project } from '@/types/portfolio'

export default function ProjectGallery({ project }: { project: Project }) {
    const track = useRef<HTMLDivElement>(null)
    const [index, setIndex] = useState(0)
    const images = [project.image, ...(project.gallery ?? [])]

    function move(direction: number) {
        const el = track.current
        if (!el) return
        const next = (index + direction + images.length) % images.length
        el.scrollTo({ left: next * el.clientWidth })
    }

    return (
        <div className="absolute inset-0" role="group" aria-label={`${project.title} screenshots`}>
            <div
                ref={track}
                className="flex size-full snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-x-contain motion-safe:scroll-smooth [scrollbar-width:none]"
                onScroll={({ currentTarget }) => {
                    setIndex(Math.round(currentTarget.scrollLeft / currentTarget.clientWidth))
                }}
            >
                {images.map((src, i) => (
                    <div key={src} className="size-full shrink-0 snap-start overflow-hidden">
                        <img
                            src={src}
                            alt={i === 0 ? project.title : `${project.title} screenshot ${i + 1}`}
                            loading="lazy"
                            draggable={false}
                            className="size-full object-cover object-top motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-out-expo motion-safe:group-hover:scale-[1.04]"
                        />
                    </div>
                ))}
            </div>
            {images.length > 1 && (
                <div className="absolute right-3 bottom-3 flex items-center rounded-full bg-black/75 text-white backdrop-blur-sm">
                    <button type="button" aria-label="Previous screenshot" className="grid size-10 place-items-center rounded-full" onClick={() => move(-1)}>
                        <ChevronLeft size={16} />
                    </button>
                    <span aria-live="polite" className="font-mono text-xs tabular-nums">{index + 1}/{images.length}</span>
                    <button type="button" aria-label="Next screenshot" className="grid size-10 place-items-center rounded-full" onClick={() => move(1)}>
                        <ChevronRight size={16} />
                    </button>
                </div>
            )}
        </div>
    )
}
