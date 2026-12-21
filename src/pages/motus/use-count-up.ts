import { useEffect, useRef, useState } from 'react'

/**
 * Tweens a number to its new value so a figure moves instead of snapping.
 * Snaps on the first render and under reduced motion, so nothing counts up
 * on load or fights a user who asked for stillness.
 */
export function useCountUp(target: number, duration = 420) {
    const [value, setValue] = useState(target)
    const current = useRef(target)

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            current.current = target
            setValue(target)
            return
        }
        const from = current.current
        const delta = target - from
        if (!delta) return
        const start = performance.now()
        let raf = requestAnimationFrame(function tick(now) {
            const t = duration <= 0 ? 1 : Math.min(1, (now - start) / duration)
            const next = from + delta * (1 - (1 - t) ** 3)
            current.current = next
            setValue(next)
            if (t < 1) raf = requestAnimationFrame(tick)
        })
        return () => cancelAnimationFrame(raf)
    }, [target, duration])

    return value
}
