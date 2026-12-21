import { useState } from 'react'
import { Demo } from './Demo'
import { DemoRange } from './DemoRange'
import { useCountUp } from './use-count-up'

const money = (amount: number) => `₹${Math.round(amount).toLocaleString('en-IN')}`

export function Allocation() {
    const [payment, setPayment] = useState(800)
    const june = Math.min(payment, 500)
    const july = Math.min(payment - june, 1000)
    const credit = payment - june - july
    const juneShown = useCountUp(june)
    const julyShown = useCountUp(july)
    const creditShown = useCountUp(credit)

    return (
        <Demo label="Payment allocation" className="text-sm tabular-nums">
            <label className="block">
                <span className="flex items-center justify-between">Payment <span className="text-2xl tracking-tight">{money(payment)}</span></span>
                <DemoRange min={0} max={2000} step={50} value={payment} onChange={setPayment} aria-valuetext={money(payment)} />
            </label>
            <div className="motus-options" role="group" aria-label="Payment presets">
                {[300, 1500, 1800].map(amount => (
                    <button key={amount} aria-pressed={payment === amount} onClick={() => setPayment(amount)}>
                        {money(amount)}
                    </button>
                ))}
            </div>
            <div aria-live="polite" className="space-y-5">
                {[{ month: 'June', paid: 500, applied: june, shown: juneShown }, { month: 'July', paid: 0, applied: july, shown: julyShown }].map(({ month, paid, applied, shown }) => (
                    <div key={month}>
                        <div className="mb-2 flex flex-wrap justify-between gap-1">
                            <span>{month} · +{money(shown)}</span>
                            <span>{money(1000 - paid - shown)} due</span>
                        </div>
                        <div aria-hidden className="flex h-2 overflow-hidden rounded-full bg-foreground/10">
                            <span className="motus-bar bg-foreground/25" style={{ width: `${paid / 10}%` }} />
                            <span className="motus-bar bg-foreground" style={{ width: `${applied / 10}%` }} />
                        </div>
                    </div>
                ))}
                <p className="text-base tracking-tight">{money(juneShown + julyShown)} applied · {money(creditShown)} in credit</p>
            </div>
            <figcaption className="text-xs leading-5 text-muted-3">The lighter half of June was paid earlier. Solid shows this payment.</figcaption>
        </Demo>
    )
}

export function Receipt() {
    const [fixed, setFixed] = useState(false)
    const fee = useCountUp(fixed ? 1000 : 1180)
    const total = useCountUp(fixed ? 1180 : 1360)
    return (
        <Demo label="Receipt total" className="text-sm">
            <div className="motus-options" role="group" aria-label="Receipt calculation">
                {['Before fix', 'After fix'].map((label, i) => (
                    <button key={label} aria-pressed={fixed === (i === 1)} onClick={() => setFixed(i === 1)}>{label}</button>
                ))}
            </div>
            <div aria-live="polite" className="space-y-3 font-mono text-xs sm:text-sm">
                <p className="flex justify-between">Collected <span>₹1,180</span></p>
                <p className="flex justify-between">{fixed ? 'Net fee' : 'Fee including tax'} <span>{money(fee)}</span></p>
                <p className="flex justify-between">Tax (18%) <span>₹180</span></p>
                <p className="flex justify-between pt-2 text-base">Printed total <span className={fixed ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>{money(total)}</span></p>
                <p key={fixed ? 'fixed' : 'before'} className="motus-swap pt-2 font-sans text-sm">{fixed ? 'Matches the payment. Tax is shown once.' : '₹180 too high. Tax was added twice.'}</p>
            </div>
        </Demo>
    )
}
