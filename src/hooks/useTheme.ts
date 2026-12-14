import { flushSync } from 'react-dom'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import './theme-reveal.css'

interface ThemeState {
    theme: 'light' | 'dark'
    toggleTheme: (button: HTMLButtonElement) => void
}

let reveal: ViewTransition | undefined

function switchTheme(button: HTMLButtonElement, update: () => void) {
    const root = document.documentElement
    const animate =
        typeof document.startViewTransition === 'function' &&
        !window.matchMedia('(prefers-reduced-motion: reduce)').matches &&
        CSS.supports('clip-path', 'circle(0px at 0px 0px)')

    // Capture the final colors, not the first frame of individual hover fades.
    root.classList.add('theme-switching')
    if (!animate) {
        flushSync(update)
        void root.offsetWidth
        root.classList.remove('theme-switching')
        return
    }

    const { left, top, width, height } = button.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
    )
    root.style.setProperty('--theme-origin', `${x}px ${y}px`)
    root.style.setProperty('--theme-radius', `${Math.ceil(radius)}px`)
    const transition = document.startViewTransition(() => flushSync(update))
    reveal = transition
    void transition.finished.finally(() => {
        if (reveal !== transition) return
        reveal = undefined
        root.classList.remove('theme-switching')
        root.style.removeProperty('--theme-origin')
        root.style.removeProperty('--theme-radius')
    })
}

export const useTheme = create<ThemeState>()(
    persist(
        (set) => ({
            theme: 'light',
            toggleTheme: (button) =>
                switchTheme(button, () => {
                    set(({ theme }) => {
                        const dark = theme === 'light'
                        document.documentElement.classList.toggle('dark', dark)
                        return { theme: dark ? 'dark' : 'light' }
                    })
                }),
        }),
        {
            name: 'theme-storage',
        },
    ),
)
