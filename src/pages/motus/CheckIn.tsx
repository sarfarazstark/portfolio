import { useState } from 'react'
import { Database, Monitor, Cable, Wifi, WifiOff, ScanLine } from 'lucide-react'
import { Demo } from './Demo'
import { DemoRange } from './DemoRange'
import { useCountUp } from './use-count-up'

const layers = [
    { name: 'React', Icon: Monitor, detail: 'The desk takes a QR scan or typed member ID and displays the result.' },
    { name: 'Electron', Icon: Cable, detail: 'The preload bridge forwards the request to a handler that checks for a recent scan before evaluating the membership.' },
    { name: 'SQLite', Icon: Database, detail: 'A unique key on member and attendance date keeps a return visit from creating a second row.' },
]

export function LocalPath() {
    const [selected, select] = useState(0)
    return (
        <Demo label="Scan path">
            <p className="text-sm text-muted-3">Select a layer to follow the scan</p>
            <div className="motus-options" role="group" aria-label="Application layer">
                {layers.map(({ name, Icon }, index) => (
                    <button key={name} aria-pressed={index === selected} onClick={() => select(index)}
                        className="grid justify-items-center gap-2 py-3 text-xs sm:text-sm">
                        <Icon size={20} aria-hidden />{name}
                    </button>
                ))}
            </div>
            <p key={selected} className="motus-swap min-h-[4lh] text-sm leading-6 text-muted-2" aria-live="polite">{layers[selected].detail}</p>
        </Demo>
    )
}

function clock(minutes: number) {
    const hour = 8 + Math.floor(minutes / 60)
    return `${String(hour).padStart(2, '0')}:${String(minutes % 60).padStart(2, '0')}`
}

const initial = { time: 0, saved: 0, remote: 0, attempts: 0 }

export default function CheckIn() {
    const [offline, setOffline] = useState(false)
    const [delay, setDelay] = useState(5)
    const [scan, setScan] = useState(initial)
    const next = scan.time + delay
    const duplicate = next - scan.saved <= 30
    const endOfDay = next >= 16 * 60
    const Signal = offline ? WifiOff : Wifi
    const scans = useCountUp(scan.attempts + 1)
    const message = scan.attempts === 0
        ? 'First check-in saved.'
        : scan.time === scan.saved
          ? 'Return visit. Updated the same row.'
          : `Duplicate. Already checked in ${scan.time - scan.saved} min ago. No write.`

    function reset() {
        setScan(initial)
        setDelay(5)
        setOffline(false)
    }

    return (
        <Demo label="Check-in" className="text-sm tabular-nums">
            <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-2">
                    <Signal size={17} aria-hidden className={offline ? 'text-red-700 dark:text-red-400' : 'text-emerald-700 dark:text-emerald-400'} />
                    {offline ? 'Offline' : 'Online'}
                </span>
                <button className="motus-btn" onClick={() => setOffline(!offline)}>
                    {offline ? 'Reconnect' : 'Go offline'}
                </button>
            </div>
            <div aria-live="polite" className="grid grid-cols-2 gap-3 text-xs text-muted-3">
                <div>Motus · local<strong key={scan.saved} className="motus-swap mt-1 block text-lg font-light text-foreground">{clock(scan.saved)}</strong></div>
                <div>Server-only app<strong key={scan.remote} className="motus-swap mt-1 block text-lg font-light text-foreground">{offline ? 'Unavailable' : clock(scan.remote)}</strong></div>
            </div>
            <p className="text-sm leading-6 text-muted-3">Go offline, select +31 min and scan. Reconnect to compare the two records.</p>
            <label className="block">Advance by {delay} min
                <DemoRange min={1} max={60} value={delay} onChange={setDelay} aria-valuetext={`${delay} minutes`} />
            </label>
            <div className="motus-options" role="group" aria-label="Time presets">
                {[5, 30, 31].map(n => (
                    <button key={n} onClick={() => setDelay(n)} aria-pressed={delay === n}>+{n} min</button>
                ))}
            </div>
            <div className="flex items-center gap-3">
                <button disabled={endOfDay} className="motus-btn motus-btn-primary flex-1"
                    onClick={() => setScan({
                        time: next,
                        saved: duplicate ? scan.saved : next,
                        remote: offline || next - scan.remote <= 30 ? scan.remote : next,
                        attempts: scan.attempts + 1,
                    })}>
                    <ScanLine size={17} aria-hidden />{endOfDay ? 'End of day' : `Scan at ${clock(next)}`}
                </button>
                <button className="motus-btn motus-btn-ghost" onClick={reset}>Reset</button>
            </div>
            <div role="status" className="space-y-2">
                <div className="flex flex-wrap justify-between gap-1 font-mono text-xs">
                    <span>1 local row · {clock(scan.saved)}</span><span>Scans: {Math.round(scans)}</span>
                </div>
                <p key={message} className={`motus-swap ${scan.time === scan.saved ? 'text-emerald-700 dark:text-emerald-400' : 'text-amber-800 dark:text-amber-400'}`}>
                    {clock(scan.time)} · {message}</p>
                <p className="text-xs leading-5 text-muted-3">{endOfDay ? 'Reset for another morning.' : duplicate
                    ? 'Next scan: within 30 minutes of the saved time.'
                    : 'Next scan: outside the duplicate window.'}</p>
            </div>
        </Demo>
    )
}
