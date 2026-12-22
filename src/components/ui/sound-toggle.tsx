import { motion, useReducedMotion } from 'framer-motion'
import { VolumeX } from 'lucide-react'
import { useSound } from '@/hooks/use-sound'
import { useSoundSettings } from '@/hooks/useSoundSettings'
import { toggle001Sound } from '@/lib/toggle-001'
import { useWebHaptics } from 'web-haptics/react'
import { cn } from '@/lib/utils'

/**
 * Speaker that mutes the site. The arcs draw themselves in on every render
 * where sound is on, which is the only feedback the button has besides the
 * icon swap.
 */
export function SoundToggle({ className }: { className?: string }) {
    const soundEnabled = useSoundSettings((s) => s.soundEnabled)
    const toggleSound = useSoundSettings((s) => s.toggleSound)
    const [playToggle] = useSound(toggle001Sound, { interrupt: true })
    const { trigger } = useWebHaptics()
    const reduce = useReducedMotion()

    return (
        <button
            type="button"
            aria-label={soundEnabled ? 'Mute sound' : 'Unmute sound'}
            aria-pressed={soundEnabled}
            onClick={() => {
                if (soundEnabled) playToggle()
                toggleSound()
                trigger(10)
            }}
            className={cn(
                'grid size-8 shrink-0 cursor-pointer place-items-center rounded-full text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:outline-none',
                className,
            )}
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
                            transition={{ duration: 0.18, delay: i * 0.09 }}
                        />
                    ))}
                </svg>
            ) : (
                <VolumeX size={18} />
            )}
        </button>
    )
}
