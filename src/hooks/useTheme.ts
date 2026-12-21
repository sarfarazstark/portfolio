import { flushSync } from 'react-dom'
import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { switchTheme } from '@/lib/theme-switch'

interface ThemeState {
    theme: 'light' | 'dark'
    toggleTheme: (button: HTMLButtonElement) => void
}

export const useTheme = create<ThemeState>()(
    persist(
        (set) => ({
            theme: 'light',
            toggleTheme: (button) =>
                void switchTheme({
                    // circle | wipe | dither | ascii
                    style: 'dither',
                    from: button,
                    // The skill's default is 800 ms; a portfolio toggle should
                    // feel like a flick, not a scene change.
                    duration: 450,
                    band: 200,
                    // The class must land before the snapshot, so the new page
                    // is captured in its final colours.
                    apply: () =>
                        flushSync(() => {
                            set(({ theme }) => {
                                const dark = theme === 'light'
                                document.documentElement.classList.toggle(
                                    'dark',
                                    dark,
                                )
                                return { theme: dark ? 'dark' : 'light' }
                            })
                        }),
                }),
        }),
        {
            name: 'theme-storage',
        },
    ),
)
