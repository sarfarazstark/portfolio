import Inspector from './Inspector'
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
import { useEffect, useRef, useState } from 'react'
import LiquidGlass from 'liquid-glass-react'
import { useTheme } from '@/hooks/useTheme'
import { useSound } from '@/hooks/use-sound'
import { useSoundSettings } from '@/hooks/useSoundSettings'
import { click001Sound } from '@/lib/click-001'
import { toggle001Sound } from '@/lib/toggle-001'
import { cn } from '@/lib/utils'
import { useWebHaptics } from 'web-haptics/react'
import './dock.css'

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
    const [inspect, setInspect] = useState(false)
    const navRef = useRef<HTMLElement>(null)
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

            // Near the end, short sections may never reach the top reading line.
            const remaining = totalHeight - scrollPosition
            const threshold = Math.max(150, window.innerHeight - remaining * 2)
            let currentSection = 'home'
            let closest = -Infinity

            for (const { href } of SECTIONS) {
                const element = document.getElementById(href.slice(1))
                if (!element) continue
                const { top } = element.getBoundingClientRect()
                const readingLine = href === '#contact' ? 150 : threshold
                if (top <= readingLine && top > closest) {
                    closest = top
                    currentSection = href.slice(1)
                }
            }

            setActiveSection(currentSection)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        window.addEventListener('resize', handleScroll)
        handleScroll()

        return () => {
            window.removeEventListener('scroll', handleScroll)
            window.removeEventListener('resize', handleScroll)
        }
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
        <>
        <button
            type="button"
            aria-label="Inspect mode"
            title={inspect ? 'Exit inspect mode' : 'Inspect page'}
            aria-pressed={inspect}
            onClick={() => {
                playToggle()
                setInspect(!inspect)
            }}
            className="fixed top-[calc(1rem+env(safe-area-inset-top))] right-4 z-50 grid size-11 place-items-center rounded-full bg-background/90 text-foreground shadow-md ring-1 ring-border backdrop-blur-md aria-pressed:bg-blue-700 aria-pressed:text-white sm:right-6 lg:top-auto lg:right-auto lg:bottom-[calc(2.25rem+env(safe-area-inset-bottom))] lg:left-[calc(50%+15.25rem)]"
        >
            <svg aria-hidden="true" viewBox="0 0 20 20" width="20" height="20" fill="currentColor">
                <rect x="3" y="3" width="1.5" height="1.5" />
                <rect x="6.5" y="3" width="1.5" height="1.5" />
                <rect x="10" y="3" width="1.5" height="1.5" />
                <rect x="13.5" y="3" width="1.5" height="1.5" />
                <rect x="17" y="3" width="1.5" height="1.5" />
                <rect x="3" y="6.5" width="1.5" height="1.5" />
                <rect x="3" y="10" width="1.5" height="1.5" />
                <rect x="3" y="13.5" width="1.5" height="1.5" />
                <rect x="3" y="17" width="1.5" height="1.5" />
                <rect x="17" y="6.5" width="1.5" height="1.5" />
                <rect x="6.5" y="17" width="1.5" height="1.5" />
                <path d="M10 10h7v1.75h-4.01l5.51 5.51-1.24 1.24-5.51-5.51V17H10v-7z" />
            </svg>
        </button>
        {inspect && <Inspector onExit={setInspect} />}
        <motion.nav
            ref={navRef}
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
            className="fixed inset-x-0 bottom-[calc(1rem+env(safe-area-inset-bottom))] z-50 mx-auto w-[min(23rem,calc(100vw-12px))] sm:bottom-[calc(1.5rem+env(safe-area-inset-bottom))] sm:w-[29rem]"
        >
            {/* The glass wraps the dock, as the library's own example does, so
                it sizes to the icons and refracts whatever scrolls behind the
                pill. Its elasticity is off so it cannot fight the icon magnify. */}
            <LiquidGlass
                className="dock-glass"
                cornerRadius={999}
                padding="0"
                elasticity={0}
                displacementScale={100}
                blurAmount={0.5}
                saturation={140}
                aberrationIntensity={2}
                mouseContainer={navRef}
                style={{ width: '100%', left: '50%', top: '50%' }}
            >
            <div className="grid w-full grid-cols-8 items-center rounded-full p-2 sm:p-3">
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
                    onClick={(event) => {
                        playToggle()
                        toggleTheme(event.currentTarget)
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
            </div>
            </LiquidGlass>
        </motion.nav>
        </>
    )
}
