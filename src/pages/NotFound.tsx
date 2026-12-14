import { Link, useLocation } from 'react-router-dom'
import { useSeo } from '@/hooks/useSeo'

export default function NotFound() {
    const { pathname } = useLocation()
    useSeo({ title: '404 — Sarfaraz', description: 'Page not found.', path: pathname })

    return (
        <main className="mx-auto grid min-h-svh max-w-2xl content-center gap-3 px-6 py-12 text-center">
            <div aria-hidden="true" className="sheet-frame -rotate-2 bg-background">
                <div className="sheet-header">Sarfaraz / Missing sheet</div>
                <div className="border-b border-dashed border-foreground/40 py-8 font-mono text-8xl tracking-tighter">
                    4<span className="inline-block translate-y-4 rotate-12 text-muted-foreground">0</span>4
                </div>
            </div>
            <div className="sheet-frame rotate-1 border-t border-dashed border-foreground/40 bg-background px-4 py-10">
                <h1 className="text-xl font-medium">This page fell out.</h1>
                <p className="mt-2 text-sm text-muted-foreground">I couldn’t find the page you requested.</p>
                <div className="mt-5 flex flex-wrap justify-center gap-5 font-mono text-xs underline underline-offset-4">
                    <Link className="py-3" to="/">Back to home</Link>
                    <Link className="py-3" to="/projects">All projects</Link>
                </div>
            </div>
        </main>
    )
}
