import { motion, useReducedMotion } from 'framer-motion'
import {
    Home,
    Briefcase,
    GraduationCap,
    Code,
    FolderOpen,
    Mail,
    Sun,
    Moon,
    VolumeX,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useTheme } from '@/hooks/useTheme'
import { useSound } from '@/hooks/use-sound'
import { useSoundSettings } from '@/hooks/useSoundSettings'
import { click001Sound } from '@/lib/click-001'
import { toggle001Sound } from '@/lib/toggle-001'
import { cn } from '@/lib/utils'
import { useWebHaptics } from 'web-haptics/react'

const spring = { type: 'spring', stiffness: 430, damping: 29 } as const
const target =
    'relative grid h-11 w-full place-items-center rounded-full focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:outline-none'

/**
 * Both the nav order and the scroll spy read this list, so reordering the
 * page can never leave one of them behind: the spy resolves the active
 * section by position on screen, not by index in here.
 */
const SECTIONS = [
    { icon: Home, label: 'Home', href: '#home' },
    { icon: Briefcase, label: 'Experience', href: '#work' },
    { icon: FolderOpen, label: 'Projects', href: '#projects' },
    { icon: Code, label: 'Skills', href: '#skills' },
    { icon: GraduationCap, label: 'Education', href: '#education' },
    { icon: Mail, label: 'Contact', href: '#contact' },
] as const

export default function Dock() {
    const { theme, toggleTheme } = useTheme()
    const [activeSection, setActiveSection] = useState<string>('home')
    const reduce = useReducedMotion()
    const [hover, setHover] = useState(-1)
    const [focus, setFocus] = useState(-1)
    const current = focus >= 0 ? focus : hover
    const { trigger } = useWebHaptics()
    const [play] = useSound(click001Sound, { interrupt: true })

    const soundEnabled = useSoundSettings((s) => s.soundEnabled)
    const toggleSound = useSoundSettings((s) => s.toggleSound)

    const [playToggle] = useSound(toggle001Sound, { interrupt: true })

    useEffect(() => {
        const handleScroll = () => {
            // Priority 1: Check if we are at the very bottom of the page
            const scrollPosition = window.innerHeight + window.scrollY
            const totalHeight = document.documentElement.scrollHeight
            const isAtBottom = scrollPosition >= totalHeight - 50

            if (isAtBottom) {
                setActiveSection('contact')
                return
            }

            // Priority 2: the active section is the lowest one whose top has
            // passed the threshold, i.e. the one on screen rather than the
            // last id in a list. This aligns with scroll-padding-top in
            // index.css and does not depend on the order of SECTIONS.
            let currentSection = 'home'
            let closest = -Infinity
            const threshold = 150 // px from the top

            for (const { href } of SECTIONS) {
                const element = document.getElementById(href.slice(1))
                if (!element) continue
                const { top } = element.getBoundingClientRect()
                if (top <= threshold && top > closest) {
                    closest = top
                    currentSection = href.slice(1)
                }
            }

            setActiveSection(currentSection)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        // Trigger initial check
        handleScroll()

        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    function interaction(index: number, label: string) {
        return {
            'aria-label': label,
            onPointerEnter: (e: React.PointerEvent) => {
                if (e.pointerType === 'mouse') setHover(index)
            },
            onFocus: (e: React.FocusEvent) => {
                if (e.currentTarget.matches(':focus-visible')) setFocus(index)
            },
            onBlur: () => setFocus(-1),
            whileTap: reduce ? undefined : { scale: 0.91 },
            transition: spring,
            className: target,
        }
    }

    function tooltip(index: number, text: string) {
        return (
            current === index && (
                <motion.span
                    aria-hidden="true"
                    layoutId={reduce ? undefined : 'dock-label'}
                    initial={reduce ? false : { opacity: 0, y: 4 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.14 }}
                    className="pointer-events-none absolute -top-11 w-max rounded-md bg-foreground px-2 py-1 text-xs text-background"
                >
                    {text}
                </motion.span>
            )
        )
    }

    const dark = theme === 'dark'
    return (
        <motion.nav
            aria-label="Main navigation"
            initial={reduce ? false : { y: 90, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            onPointerLeave={() => setHover(-1)}
            onKeyDown={(e) => {
                if (e.key === 'Escape') {
                    setFocus(-1)
                    setHover(-1)
                }
            }}
            onClickCapture={(e) => {
                if (
                    e.target instanceof Element &&
                    e.target.closest('a,button') &&
                    'pointerType' in e.nativeEvent &&
                    e.nativeEvent.pointerType === 'touch'
                )
                    trigger(10)
            }}
            className="fixed bottom-[calc(1rem+env(safe-area-inset-bottom))] left-1/2 z-50 grid w-[min(23rem,calc(100vw-12px))] -translate-x-1/2 grid-cols-8 items-center rounded-full bg-background/80 p-2 shadow-xl ring-1 ring-border backdrop-blur-md sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:w-[29rem] sm:p-3"
        >
            {SECTIONS.map(({ icon: Icon, href, label }, i) => {
                const active = activeSection === href.slice(1)
                const distance =
                    hover < 0 || reduce ? Infinity : Math.abs(hover - i)
                const zoom = distance === 0 ? 1 : distance === 1 ? 0.35 : 0
                return (
                    <motion.a
                        key={href}
                        href={href}
                        {...interaction(i, label)}
                        aria-current={active ? 'location' : undefined}
                        onClick={() => play()}
                    >
                        <motion.span
                            animate={{ scale: 1 + zoom * 0.22, y: -7 * zoom }}
                            transition={reduce ? { duration: 0 } : spring}
                            className="pointer-events-none relative grid aspect-square w-[82%] max-w-10 place-items-center rounded-full bg-button"
                        >
                            {active && (
                                <motion.span
                                    layoutId={
                                        reduce ? undefined : 'active-pill'
                                    }
                                    transition={spring}
                                    className="absolute inset-0 rounded-full bg-foreground"
                                />
                            )}
                            <Icon
                                className={cn(
                                    'relative size-1/2 transition-colors',
                                    active
                                        ? 'text-background'
                                        : distance === 0
                                          ? 'text-foreground'
                                          : 'text-muted-foreground',
                                )}
                            />
                        </motion.span>
                        {tooltip(i, label)}
                    </motion.a>
                )
            })}
            <div className="col-span-2 grid grid-cols-2 rounded-full bg-button text-foreground ring-1 ring-border-2">
                <motion.button
                    type="button"
                    {...interaction(6, 'Sound')}
                    aria-pressed={soundEnabled}
                    onClick={() => {
                        if (soundEnabled) playToggle()
                        toggleSound()
                    }}
                >
                    {soundEnabled ? (
                        <svg
                            width="18"
                            height="18"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            aria-hidden="true"
                        >
                            <path d="M11 4 6 9H2v6h4l5 5Z" />
                            {['M15 9q3 3 0 6', 'M18 5q7 7 0 14'].map((d, i) => (
                                <motion.path
                                    key={d}
                                    d={d}
                                    initial={reduce ? false : { pathLength: 0 }}
                                    animate={{ pathLength: 1 }}
                                    transition={{
                                        duration: 0.18,
                                        delay: i * 0.09,
                                    }}
                                />
                            ))}
                        </svg>
                    ) : (
                        <VolumeX size={18} />
                    )}
                    {tooltip(6, soundEnabled ? 'Mute sound' : 'Unmute sound')}
                </motion.button>
                <motion.button
                    type="button"
                    {...interaction(7, 'Dark mode')}
                    aria-pressed={dark}
                    onClick={() => {
                        playToggle()
                        toggleTheme()
                    }}
                >
                    <span className="absolute left-0 h-5 w-px bg-border" />
                    <Sun
                        size={18}
                        className={cn(
                            'absolute transition-all duration-300',
                            !dark && '-rotate-90 scale-50 opacity-0',
                        )}
                    />
                    <Moon
                        size={18}
                        className={cn(
                            'absolute transition-all duration-300',
                            dark && 'rotate-90 scale-50 opacity-0',
                        )}
                    />
                    {tooltip(7, 'Theme')}
                </motion.button>
            </div>
        </motion.nav>
    )
}
