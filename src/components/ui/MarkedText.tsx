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
 * Deep accents: white clears WCAG AA (4.5:1) on every one, on the white sheet
 * and on the dark one, so a single list serves both themes.
 */
const INKS = [
    '#0e65f4',
    '#0b7f59',
    '#7943f5',
    '#c2410c',
    '#d51674',
    '#0e7490',
]

/** :name:word for an icon from ICONS and the word it marks; anything else stays literal text. */
const MARKER = /:([a-z][a-z-]*):([^\s,.;:]+)/g

/**
 * White or near-black, whichever clears WCAG AA (4.5:1) on the ink. The
 * mid-tone accents are too light for white, so most chips take black.
 */
function oppositeInk(hex: string) {
    const n = parseInt(hex.slice(1), 16)
    const channel = (v: number) => {
        const s = v / 255
        return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4
    }
    const luma =
        0.2126 * channel((n >> 16) & 255) +
        0.7152 * channel((n >> 8) & 255) +
        0.0722 * channel(n & 255)
    return 1.05 / (luma + 0.05) >= 4.5 ? '#ffffff' : '#0a0a0a'
}

function InlineChip({ Icon, color, label }: { Icon: KubaiIconComponent; color: string; label: string }) {
    const [hover, setHover] = useState<boolean>()
    const [lifted, setLifted] = useState(false)
    const timer = useRef<number | undefined>(undefined)
    useEffect(() => () => window.clearTimeout(timer.current), [])
    const ink = oppositeInk(color)
    return (
        <span
            className="mx-0.5 inline-flex items-center gap-1 rounded-full py-1 pr-2 pl-1.5 align-middle text-[13px] leading-none transition-[filter,box-shadow] duration-200 hover:brightness-90 hover:shadow-(--shadow-lift)"
            style={{ background: color, color: ink }}
            onMouseEnter={() => setLifted(true)}
            onMouseLeave={() => setLifted(false)}
        >
            <Icon
                size={14}
                color={ink}
                aria-hidden="true"
                focusable="false"
                hover={hover || lifted}
                onMouseDown={event => event.preventDefault()}
                onClick={() => {
                    window.clearTimeout(timer.current)
                    setHover(false)
                    requestAnimationFrame(() => setHover(true))
                    timer.current = window.setTimeout(() => setHover(false), 700)
                }}
                className="focus:outline-none"
            />
            {label}
        </span>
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
        parts.push(
            <InlineChip
                key={at}
                Icon={Icon}
                color={INKS[ink++ % INKS.length]}
                label={match[2]}
            />,
        )
        last = at + match[0].length
    }
    if (last < text.length) parts.push(text.slice(last))
    return <>{parts}</>
}
