import type { ReactNode } from 'react'
import { cn } from '@/lib/utils'

/**
 * Shell for the case study's figures. Same surface, ring and bevel as the
 * rest of the sheet, plus a bar that names the demo so the set reads as one
 * system instead of a stack of grey boxes.
 */
export function Demo({
    label,
    children,
    className,
}: {
    label: string
    children: ReactNode
    className?: string
}) {
    return (
        <figure className={cn('motus-demo', className)}>
            <div className="motus-demo-bar">
                <span className="motus-demo-label">{label}</span>
                <span className="motus-demo-tag">Interactive</span>
            </div>
            {children}
        </figure>
    )
}
