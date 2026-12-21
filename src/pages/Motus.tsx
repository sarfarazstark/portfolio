import { useEffect, useState } from 'react'
import { ArrowLeft, ArrowUp, ArrowUpRight, Code2, Plus } from 'lucide-react'
import { Link } from 'react-router-dom'
import { useSeo } from '@/hooks/useSeo'
import CheckIn, { LocalPath } from './motus/CheckIn'
import { Allocation, Receipt } from './motus/Billing'
import { Demo } from './motus/Demo'
import { DemoRange } from './motus/DemoRange'
import { useCountUp } from './motus/use-count-up'
import './motus/controls.css'

function Dashboard() {
    return (
        <figure className="bg-surface-3 p-3 sm:p-4">
            <a className="block rounded-md focus-visible:outline-offset-4" href="/images/motus-dashboard.webp" target="_blank" rel="noreferrer" aria-label="Open full-size Motus dashboard in a new tab">
                <img width={1280} height={720} className="w-full cursor-zoom-in rounded-md shadow-lg" src="/images/motus-dashboard.webp" alt="Motus dashboard showing revenue, profit and daily check-ins" />
            </a>
        </figure>
    )
}

const chapters = ['Overview', 'Design', 'Architecture', 'Performance', 'Attendance', 'Billing', 'Receipts', 'Recovery', 'Licensing', 'Reflection'] as const

function ActivityQueries() {
    const [count, setCount] = useState(50)
    const queries = useCountUp(count * 3)
    return (
        <Demo label="Query count" className="text-sm tabular-nums">
            <label htmlFor="members" className="flex justify-between">Members on screen <span aria-hidden>{count}</span></label>
            <DemoRange id="members" min={10} max={500} step={10} value={count} onChange={setCount} />
            <output htmlFor="members" className="block space-y-3">
                <span className="flex justify-between">Original <span>{Math.round(queries)} queries</span></span>
                <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-foreground/10">
                    <span className="motus-bar block h-full bg-foreground/35" style={{ width: `${count / 5}%` }} />
                </span>
                <span className="flex justify-between">Batched <span className="text-emerald-700 dark:text-emerald-400">3 queries</span></span>
                <span aria-hidden className="block h-2 overflow-hidden rounded-full bg-foreground/10">
                    <span className="block h-full w-[0.2%] min-w-px bg-emerald-700 dark:bg-emerald-400" />
                </span>
            </output>
            <figcaption className="text-xs leading-5 text-muted-3">Both bars use the same scale: 0 to 1,500 activity queries. These counts don’t measure load time.</figcaption>
        </Demo>
    )
}

function ChapterNav() {
    const [active, setActive] = useState('')

    useEffect(() => {
        const sections = document.querySelectorAll<HTMLElement>('article > section[id]')
        function trackChapter() {
            const line = 112
            const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1
            let current = ''
            for (const section of sections) {
                const top = section.getBoundingClientRect().top
                if (!atEnd && top > line) break
                current = section.id
                if (atEnd && top >= 0 && window.location.hash === `#${current}`) break
            }
            setActive(current)
        }

        const target = document.getElementById(window.location.hash.slice(1))
        if (target?.matches('section[id]')) target.scrollIntoView({ behavior: 'instant' })
        trackChapter()
        window.addEventListener('hashchange', trackChapter)
        window.addEventListener('scroll', trackChapter, { passive: true })
        window.addEventListener('resize', trackChapter)
        return () => {
            window.removeEventListener('hashchange', trackChapter)
            window.removeEventListener('scroll', trackChapter)
            window.removeEventListener('resize', trackChapter)
        }
    }, [])

    return (
        <nav aria-label="Case study sections" className="sticky top-0 z-10 flex items-center gap-4 border-y border-border bg-background px-3 text-[13px] sm:px-4">
            <label className="flex min-h-11 w-full items-center justify-between gap-2 min-[896px]:hidden">
                <span className="text-muted-3">Jump to</span>
                <select className="min-h-11 bg-background text-base text-foreground" value={active} onChange={e => { window.location.hash = e.target.value }}>
                    <option value="" disabled>Choose section</option>
                    {chapters.map(label => <option key={label} value={label.toLowerCase()}>{label}</option>)}
                </select>
            </label>
            {chapters.map(label => {
                const id = label.toLowerCase()
                return (
                    <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined}
                        className="relative hidden min-h-11 items-center text-muted-3 transition-colors hover:text-foreground focus-visible:outline-offset-2 aria-[current=location]:text-foreground after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:rounded-full after:bg-current after:opacity-0 hover:after:opacity-25 aria-[current=location]:after:opacity-100 min-[896px]:flex">
                        {label}
                    </a>
                )
            })}
        </nav>
    )
}

function Chapter({ label, title, children, example, below }: {
    label: typeof chapters[number]
    title: string
    children: React.ReactNode
    example?: React.ReactNode
    below?: React.ReactNode
}) {
    const id = label.toLowerCase()
    return (
        <section id={id} className={`grid -scroll-mt-12 items-start gap-6 border-b border-border px-3 py-5 sm:px-4 sm:py-6 ${example ? 'lg:grid-cols-2 lg:gap-x-8' : '[&_p]:max-w-[70ch]'}`}>
            <div className="min-w-0 space-y-4 text-[15px] leading-[1.75] text-pretty text-muted-2">
                <p className="font-mono text-xs text-muted-3">{label}</p>
                <h2 className="text-[26px] leading-[1.2] tracking-[-0.02em] text-balance text-foreground sm:text-3xl">{title}</h2>
                {children}
            </div>
            {example}
            {below}
        </section>
    )
}

function Source({ file, children }: { file: string; children: string }) {
    return (
        <details className="motus-source group text-muted-3">
            <summary className="flex min-h-11 items-center gap-2 rounded-lg font-mono text-xs hover:text-foreground">
                <Code2 size={16} /> {file} <Plus className="ml-auto transition-transform duration-200 ease-out group-open:rotate-45" size={16} />
            </summary>
            <pre className="rounded-lg bg-surface-3 p-4 text-xs leading-6 wrap-anywhere whitespace-pre-wrap"><code>{children}</code></pre>
        </details>
    )
}

export default function Motus() {
    useSeo({
        title: 'Motus: Offline Gym Management Software | Sarfaraz',
        description: 'How I built Motus to handle gym check-ins, billing and data recovery offline. Try the payment logic and see how I reduced SQLite queries.',
        path: '/projects/motus',
    })
    return (
        <main id="top" className="mx-auto max-w-215 px-3 pt-3 pb-16 sm:pt-7">
            <article className="sheet-frame bg-background px-px">
                <nav aria-label="Project links" className="flex justify-between border-b border-border px-3 py-1 text-sm sm:px-4">
                    <Link to="/projects" className="group inline-flex min-h-11 items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground">
                        <ArrowLeft className="size-3 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5" /> All projects
                    </Link>
                    <a href="https://motus.shalestack.com/" className="inline-flex min-h-11 items-center gap-2 underline-offset-4 hover:underline">Visit Motus <ArrowUpRight size={15} /></a>
                </nav>
                <header className="grid items-end gap-6 p-3 sm:p-4 lg:grid-cols-[1fr_15rem] lg:gap-8">
                    <div>
                        <p className="font-mono text-xs text-muted-3">Case study / Gym management</p>
                        <h1 className="mt-4 flex items-center gap-3 text-5xl leading-[1.05] tracking-[-0.035em] sm:text-6xl"><img src="/images/motus.svg" alt="" className="size-12 sm:size-14" />Motus</h1>
                        <p className="mt-4 max-w-xl text-lg leading-[1.5] tracking-[-0.015em] text-pretty text-muted-2 sm:text-xl">I built a desktop app for gym staff to check in members, collect fees and manage renewals, even when the internet goes down.</p>
                        <p className="mt-4 font-mono text-xs text-muted-3">Electron · React · SQLite · TypeScript</p>
                    </div>
                    <dl className="space-y-2 text-sm [&_div]:flex [&_div]:justify-between [&_div]:gap-2 [&_dt]:text-muted-3">
                        <div><dt>Started</dt><dd>Feb 2026</dd></div>
                        <div><dt>Role</dt><dd>Solo designer &amp; developer</dd></div>
                        <div><dt>Status</dt><dd className="text-emerald-700 dark:text-emerald-400">In development</dd></div>
                    </dl>
                </header>
                <ChapterNav />
                <Dashboard />
                <Chapter label="Overview" title="Why I built Motus">
                    <p>A gym knows when you visit, how much you pay and what you owe. I wanted owners to be able to run the front desk without sending those records to my servers. So I built Motus around a database on the gym’s own computer.</p>
                </Chapter>
                <Chapter label="Design" title="From a member’s name to their last payment">
                    <p>At the desk, a question about a renewal can turn into a search for an old payment. I kept search, sorting and row actions in familiar places across tables so staff can switch tasks without learning another set of controls.</p>
                    <div className="grid gap-3 sm:grid-cols-3">
                        {['Members', 'Payments', 'Expenses'].map(name => {
                            const src = '/images/motus-' + name.toLowerCase() + '.png'
                            return <a key={name} href={src} target="_blank" rel="noreferrer" aria-label={`Open full-size ${name} screenshot in a new tab`} className="space-y-2 text-sm hover:text-foreground focus-visible:outline-offset-4">
                                <img src={src} width={1280} height={720} loading="lazy" alt="" className="cursor-zoom-in rounded-md border border-border" />
                                <span className="flex items-center gap-1">{name} <ArrowUpRight size={14} /></span>
                            </a>
                        })}
                    </div>
                </Chapter>
                <Chapter label="Architecture" title="What has to work without Wi-Fi?" example={<LocalPath />}>
                    <p>A member scans at 08:00. The connection drops. At 08:05 they scan again. A cached member list can tell the receptionist who’s at the desk, but it can’t tell them about a check-in it never saved.</p>
                    <p>I kept the attendance record on the desk computer. The next scan reads the same database the first scan wrote to. When Wi-Fi comes back, there’s nothing to replay.</p>
                </Chapter>
                <Chapter label="Performance" title="The cost of ‘Last active’" example={<ActivityQueries />} below={
                    <div className="col-span-full space-y-3 border-t border-border pt-5 text-[15px] leading-7 text-pretty text-muted-2 [&_p]:max-w-[70ch]">
                        <h3 className="text-xl tracking-tight text-foreground">Why did a status change take 983 ms?</h3>
                        <p>In one test, blocking a member took almost a second. SQLite finished the write in 1–2 ms. The interface fetched the entire list again, then a change notification triggered a second fetch.</p>
                        <p>I removed the duplicate request and updated the member’s row as soon as the write succeeded.</p>
                    </div>
                }>
                    <p>To show when a member was last active, I looked up their latest check-in, payment and subscription change. I repeated all three queries for every row.</p>
                    <p>I switched to one grouped query per table. Each returns the latest dates for everyone on the page. Motus then picks the most recent date for each member.</p>
                </Chapter>
                <Chapter label="Attendance" title="When is a second scan a new visit?" example={<CheckIn />}>
                    <p>The tricky part was separating a retry from a return visit. Motus checks for an accepted scan on the same attendance date within the last 30 minutes. A retry leaves the original timestamp alone.</p>
                    <p>At 08:30 the scan still counts as a retry. At 08:31 it can go through. SQLite keeps one row per member per date, so the new time replaces the old one without increasing the daily headcount.</p>
                    <Source file="attendance-handler.ts">{`and(
    eq(attendance.memberId, member.id),
    eq(attendance.attendanceDate, todayStr),
    gte(attendance.checkInTime, thirtyMinsAgo),
    or(eq(attendance.status, 'successful'), eq(attendance.status, 'overridden'))
)`}</Source>
                </Chapter>
                <Chapter label="Billing" title="One payment, two months of dues" example={<Allocation />}>
                    <p>June’s ₹1,000 fee is half paid. July’s is untouched. A member hands over ₹800. Putting all of it toward July would leave an older debt on the books.</p>
                    <p>Motus applies ₹500 to June first, then ₹300 to July. Anything beyond both balances becomes credit. The payment stays intact for the receipt.</p>
                    <p>I separated the calculation from the database writes. The planner takes balances in due-date order, so I can test partial payments without starting Electron or opening SQLite.</p>
                    <Source file="allocation-plan.ts">{`const due = Math.max(0, charge.amount - charge.paidAmount);
if (due <= 0) continue;
const applied = Math.min(remaining, due);
const newPaidAmount = charge.paidAmount + applied;`}</Source>
                </Chapter>
                <Chapter label="Receipts" title="The receipt was ₹180 too high" example={<Receipt />}>
                    <p>In this example, the cashier takes ₹1,180 for a ₹1,000 plan with 18% tax. The original receipt prints ₹1,360. The payment in the database is correct.</p>
                    <p>A billing audit traced the error to the print view. Each allocation already included tax. The template treated that amount as the net fee and added tax again.</p>
                    <p>The fix was to sum the gross amounts directly and show net and tax separately. No payment records needed changing.</p>
                </Chapter>
                <Chapter label="Recovery" title="What if the desk computer fails?" example={
                    <div className="motus-panel text-sm leading-6">
                        <ol className="list-decimal space-y-2 pl-5 marker:text-muted-3">
                            <li>Copy the live database.</li>
                            <li>Verify the copy, then encrypt it.</li>
                            <li>Before restoring, check that the password opens the backup.</li>
                        </ol>
                        <p className="border-t border-border pt-3"><span className="text-red-700 dark:text-red-400">Wrong password?</span> Motus leaves the live database untouched.</p>
                    </div>
                }>
                    <p>Owners can limit what staff can access, but permissions won’t help if the disk fails. Recovery depends on the last usable backup. The gym needs a copy somewhere other than the desk computer.</p>
                </Chapter>
                <Chapter label="Licensing" title="I built Aegis to license Motus">
                    <p>I originally planned to sell a lifetime licence. Feedback changed my mind. I now plan to offer an affordable Basic licence for the fully offline app and a subscription for additional Pro features.</p>
                    <p>I built Aegis to handle activation and manage devices. Motus can check the licence locally between connections.</p>
                    <a href="https://aegis.shalestack.com/" className="inline-flex min-h-11 items-center gap-1 text-foreground hover:underline">Visit Aegis <ArrowUpRight size={15} /></a>
                </Chapter>
                <Chapter label="Reflection" title="Before I put Motus on sale">
                    <p>I’m still finishing features and testing the workflows that touch money. One case I checked during the billing audit: paying ₹3,000 against a ₹2,000 charge now leaves ₹1,000 in credit.</p>
                    <p>Keeping records on one computer makes an outage manageable, but two independent desks can’t see each other’s scans.</p>
                    <p>If a gym needs to track morning and evening visits separately, I’d keep each accepted scan and count distinct members for the daily report. That costs more storage but preserves the history the current row overwrites.</p>
                </Chapter>
                <footer className="flex justify-between px-3 py-2 text-sm sm:px-4">
                    <Link className="group inline-flex items-center gap-1 py-3 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground" to="/projects">
                        <ArrowLeft className="size-3 transition-transform duration-300 ease-out-expo group-hover:-translate-x-0.5" /> All projects
                    </Link>
                    <a className="inline-flex items-center gap-2 py-3" href="#top">Back to top <ArrowUp size={15} /></a>
                </footer>
            </article>
        </main>
    )
}
