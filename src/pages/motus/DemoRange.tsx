import { useState, type CSSProperties } from 'react'
import { useCountUp } from './use-count-up'

/**
 * Range input whose thumb and fill glide to a new value instead of jumping.
 * The tween is skipped while the pointer is down, so a drag still tracks the
 * finger 1:1.
 */
export function DemoRange({
    value,
    onChange,
    min,
    max,
    step = 1,
    id,
    'aria-valuetext': ariaValueText,
}: {
    value: number
    onChange: (value: number) => void
    min: number
    max: number
    step?: number
    id?: string
    'aria-valuetext'?: string
}) {
    const [dragging, setDragging] = useState(false)
    const shown = useCountUp(value, dragging ? 0 : 420)
    // While the pointer is down the input must carry the target value, or
    // React writes the tween's last frame back and the browser cancels the drag.
    const current = dragging ? value : Math.round(shown)

    return (
        <input
            id={id}
            type="range"
            min={min}
            max={max}
            step={step}
            value={current}
            aria-valuetext={ariaValueText}
            className="h-11 w-full cursor-pointer"
            style={
                {
                    '--fill': `${((current - min) / (max - min)) * 100}%`,
                } as CSSProperties
            }
            onPointerDown={() => setDragging(true)}
            onPointerUp={() => setDragging(false)}
            onPointerCancel={() => setDragging(false)}
            onChange={(e) => onChange(e.currentTarget.valueAsNumber)}
        />
    )
}
