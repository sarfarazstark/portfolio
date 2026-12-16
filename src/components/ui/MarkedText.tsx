import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import type { KubaiIconComponent } from 'kubai-icons-react'
import Briefcase from 'kubai-icons-react/line/icons/briefcase'
import Cloud from 'kubai-icons-react/line/icons/cloud'
import Code from 'kubai-icons-react/line/icons/code'
import Cpu from 'kubai-icons-react/line/icons/cpu'
import Database from 'kubai-icons-react/line/icons/database'
import Gauge from 'kubai-icons-react/line/icons/gauge'
import GitBranch from 'kubai-icons-react/line/icons/git-branch'
import Globe from 'kubai-icons-react/line/icons/globe'
import GraduationCap from 'kubai-icons-react/line/icons/graduation-cap'
import Layers from 'kubai-icons-react/line/icons/layers'
import Monitor from 'kubai-icons-react/line/icons/monitor'
import Palette from 'kubai-icons-react/line/icons/palette'
import Rocket from 'kubai-icons-react/line/icons/rocket'
import Server from 'kubai-icons-react/line/icons/server'
import Shield from 'kubai-icons-react/line/icons/shield'
import Smartphone from 'kubai-icons-react/line/icons/smartphone'
import Sparkles from 'kubai-icons-react/line/icons/sparkles'
import Terminal from 'kubai-icons-react/line/icons/terminal'
import Zap from 'kubai-icons-react/line/icons/zap'

/**
 * Whitelisted because kubai's barrel pulls all 2,600 icons; naming each one
 * here is what keeps only these in the bundle.
 */
const ICONS: Record<string, KubaiIconComponent> = {
    briefcase: Briefcase,
    cloud: Cloud,
    code: Code,
    cpu: Cpu,
    database: Database,
    gauge: Gauge,
    'git-branch': GitBranch,
    globe: Globe,
    'graduation-cap': GraduationCap,
    layers: Layers,
    monitor: Monitor,
    palette: Palette,
    rocket: Rocket,
    server: Server,
    shield: Shield,
    smartphone: Smartphone,
    sparkles: Sparkles,
    terminal: Terminal,
    zap: Zap,
}

/**
 * Mid-tone accents: each one holds up on the white sheet and on the dark one,
 * so a single list serves both themes.
 */
const INKS = [
    '#3b82f6',
    '#10b981',
    '#8b5cf6',
    '#f59e0b',
    '#ec4899',
    '#06b6d4',
]

/** :name: for an icon from ICONS; anything else stays literal text. */
const MARKER = /:([a-z][a-z-]*):/g

function InlineIcon({ Icon, color }: { Icon: KubaiIconComponent; color: string }) {
    const [hover, setHover] = useState<boolean>()
    const timer = useRef<number | undefined>(undefined)
    useEffect(() => () => window.clearTimeout(timer.current), [])
    return (
        <Icon
            size={22}
            color={color}
            aria-hidden="true"
            focusable="false"
            hover={hover}
            onMouseDown={event => event.preventDefault()}
            onClick={() => {
                window.clearTimeout(timer.current)
                setHover(false)
                requestAnimationFrame(() => setHover(true))
                timer.current = window.setTimeout(() => setHover(false), 700)
            }}
            className="mx-0.5 inline-block -translate-y-px align-middle focus:outline-none"
        />
    )
}

/**
 * Renders a plain description string with inline Kubai icons, so the copy
 * stays a string in portfolio.json instead of becoming a component tree.
 * An unknown name is left as typed, which makes a typo visible.
 */
export function MarkedText({ text }: { text: string }) {
    const parts: ReactNode[] = []
    let last = 0
    let ink = 0
    for (const match of text.matchAll(MARKER)) {
        const Icon = ICONS[match[1]]
        const at = match.index ?? 0
        if (!Icon) continue
        if (at > last) parts.push(text.slice(last, at))
        parts.push(<InlineIcon key={at} Icon={Icon} color={INKS[ink++ % INKS.length]} />)
        last = at + match[0].length
    }
    if (last < text.length) parts.push(text.slice(last))
    return <>{parts}</>
}
