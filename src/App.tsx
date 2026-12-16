import { lazy, Suspense } from 'react'
import { useEffect } from 'react'
import {
    BrowserRouter as Router,
    Navigate,
    Route,
    Routes,
    useLocation,
} from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { useTheme } from '@/hooks/useTheme'
import Dock from '@/components/dock/Dock'
import HomePage from '@/pages/HomePage'
import ProjectsPage from '@/pages/ProjectsPage'
import { BuildNotes, TimeMachine } from '@/pages/BehindTheSite'
import NotFound from '@/pages/NotFound'
import Redirect from '@/components/ui/Redirect'

const Motus = lazy(() => import('@/pages/Motus'))

function CaseStudyLoading() {
    return (
        <main className="mx-auto max-w-215 px-3 pt-3 pb-16 font-normal sm:pt-7" aria-busy="true">
            <p role="status" className="sr-only">
                Loading case study…
            </p>
            <article aria-hidden="true" className="sheet-frame bg-background px-px motion-safe:animate-pulse">
                <div className="flex min-h-13 items-center justify-between border-b border-border px-3 sm:px-4">
                    <span className="h-4 w-24 rounded bg-foreground/10" />
                    <span className="h-4 w-28 rounded bg-foreground/10" />
                </div>
                <header className="grid items-end gap-6 p-3 sm:p-4 lg:grid-cols-[1fr_15rem] lg:gap-8">
                    <div>
                        <span className="block h-4 w-40 rounded bg-foreground/10" />
                        <div className="mt-4 flex items-center gap-3">
                            <span className="size-12 rounded-lg bg-foreground/10 sm:size-14" />
                            <span className="h-12 w-36 rounded-md bg-foreground/10 sm:h-15" />
                        </div>
                        <div className="mt-4 max-w-xl space-y-3">
                            <span className="block h-5 w-full rounded bg-foreground/10" />
                            <span className="block h-5 w-11/12 rounded bg-foreground/10" />
                            <span className="hidden h-5 w-2/3 rounded bg-foreground/10 lg:block" />
                            <span className="block h-5 w-1/2 rounded bg-foreground/10 sm:hidden" />
                            <span className="hidden h-5 w-5/12 rounded bg-foreground/10 max-[359px]:block" />
                            <span className="block h-5 w-1/3 rounded bg-foreground/10 sm:hidden" />
                        </div>
                    </div>
                    <div className="space-y-3">
                        {[0, 1, 2].map(row => (
                            <div key={row} className="flex justify-between gap-2">
                                <span className="h-4 w-16 rounded bg-foreground/10" />
                                <span className="h-4 w-28 rounded bg-foreground/10" />
                            </div>
                        ))}
                    </div>
                </header>
                <div className="flex min-h-12 items-center gap-6 border-y border-border px-3 sm:px-4">
                    {[0, 1, 2, 3].map(item => (
                        <span key={item} className="hidden h-3 w-16 rounded bg-foreground/10 min-[896px]:block" />
                    ))}
                    <span className="h-4 w-full rounded bg-foreground/10 min-[896px]:hidden" />
                </div>
                <figure className="bg-surface-3 p-3 sm:p-4">
                    <div className="aspect-video w-full rounded-md bg-foreground/5" />
                </figure>
            </article>
        </main>
    )
}

function ScrollToTop() {
    const { pathname } = useLocation()
    useEffect(() => {
        window.scrollTo(0, 0)
    }, [pathname])
    return null
}

function AnimatedRoutes() {
    const location = useLocation()
    return (
        <AnimatePresence mode="wait">
            <motion.div
                key={location.pathname}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
            >
                <Routes location={location}>
                    <Route path="/" element={<HomePage />} />
                    <Route path="/projects" element={<ProjectsPage />} />
                    <Route path="/projects/motus" element={<Suspense fallback={<CaseStudyLoading />}><Motus /></Suspense>} />
                    <Route path="/build-notes" element={<BuildNotes />} />
                    <Route path="/time-machine" element={<TimeMachine />} />
                    <Route path="*" element={<NotFound />} />
                    {/* Singular is what people type; keep it working. */}
                    <Route
                        path="/project"
                        element={<Navigate to="/projects" replace />}
                    />
                    <Route
                        path="/frontendmentor"
                        element={
                            <Redirect url="https://sarfaraz-fm.netlify.app" />
                        }
                    />
                </Routes>
            </motion.div>
        </AnimatePresence>
    )
}

function App() {
    const theme = useTheme((state) => state.theme)
    const { pathname } = useLocation()

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])

    return (
        <div className="min-h-screen text-foreground selection:bg-primary/20">
            <AnimatedRoutes />
            {pathname === '/' && <Dock />}
        </div>
    )
}

function AppShell() {
    return (
        <Router>
            <ScrollToTop />
            <App />
        </Router>
    )
}

export default AppShell
