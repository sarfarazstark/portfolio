import { useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'

export default function ResumePreview({ children }: { children: React.ReactNode }) {
    const [open, setOpen] = useState(false)
    const reduceMotion = useReducedMotion()
    const trigger = useRef<HTMLSpanElement>(null)
    const preview = useRef<HTMLImageElement>(null)

    useLayoutEffect(() => {
        const anchor = trigger.current
        const image = preview.current
        if (!open || !anchor || !image) return

        function position() {
            const rect = anchor!.getBoundingClientRect()
            const { clientWidth, clientHeight } = document.documentElement
            const below = clientHeight - rect.bottom
            const space = Math.max(rect.top, below) - 24
            const width = Math.min(210, clientWidth - 24, space * 794 / 1123)
            const center = rect.left + rect.width / 2
            const left = Math.max(12, Math.min(center - width / 2, clientWidth - width - 12))
            const above = rect.top > below
            const top = above ? rect.top - 12 - width * 1123 / 794 : rect.bottom + 12
            Object.assign(image!.style, {
                visibility: rect.bottom <= 0 || rect.top >= clientHeight ? 'hidden' : 'visible',
                width: `${width}px`,
                left: `${left}px`,
                top: `${top}px`,
                transformOrigin: `${center - left}px ${above ? 'bottom' : 'top'}`,
            })
        }
        function dismiss(event: KeyboardEvent) {
            if (event.key === 'Escape') setOpen(false)
        }
        position()
        window.addEventListener('keydown', dismiss)
        window.addEventListener('scroll', position, true)
        window.addEventListener('resize', position)
        return () => {
            window.removeEventListener('keydown', dismiss)
            window.removeEventListener('scroll', position, true)
            window.removeEventListener('resize', position)
        }
    }, [open])

    return (
        <span
            ref={trigger}
            className="inline-flex"
            onPointerEnter={(event) => {
                if (event.pointerType !== 'touch') setOpen(true)
            }}
            onPointerLeave={(event) => {
                if (!event.currentTarget.matches(':has(:focus-visible)')) setOpen(false)
            }}
            onFocus={(event) => {
                if (event.target.matches(':focus-visible')) setOpen(true)
            }}
            onBlur={() => setOpen(false)}
            onClick={() => setOpen(false)}
        >
            {children}
            {createPortal(
                <AnimatePresence>
                    {open && (
                        <motion.img
                            key="resume"
                            ref={preview}
                            src="/resume-preview.png"
                            alt="Resume print preview"
                            width={794}
                            height={1123}
                            initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                            exit={reduceMotion ? undefined : {
                                opacity: 0, scale: 0.96,
                                transition: { duration: 0.12, ease: 'easeOut' },
                            }}
                            className="pointer-events-none invisible fixed z-[100] h-auto rounded-md bg-white shadow-xl ring-1 ring-black/10"
                        />
                    )}
                </AnimatePresence>,
                document.body,
            )}
        </span>
    )
}
