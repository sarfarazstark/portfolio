import { useState } from 'react'

const money = (amount: number) => `₹${amount.toLocaleString('en-IN')}`

export function Allocation() {
    const [payment, setPayment] = useState(800)
    const june = Math.min(payment, 500)
    const july = Math.min(payment - june, 1000)
    const credit = payment - june - july

    return (
        <figure className="motus-demo space-y-4 text-sm tabular-nums">
            <label className="block">
                <span className="flex items-center justify-between">Payment <span className="text-2xl tracking-tight">{money(payment)}</span></span>
                <input type="range" min={0} max={2000} step={50}
                    style={{ backgroundSize: `${payment / 20}% 5px, 100% 5px` }}
                    value={payment} aria-valuetext={money(payment)} onChange={e => setPayment(e.currentTarget.valueAsNumber)} />
            </label>
            <div className="motus-options" role="group" aria-label="Payment presets">
                {[300, 1500, 1800].map(amount => (
                    <button key={amount} aria-pressed={payment === amount} onClick={() => setPayment(amount)}>
                        {money(amount)}
                    </button>
                ))}
            </div>
            <div aria-live="polite" className="space-y-5 pt-2">
                {[{ month: 'June', paid: 500, applied: june }, { month: 'July', paid: 0, applied: july }].map(({ month, paid, applied }) => (
                    <div key={month}>
                        <div className="mb-2 flex flex-wrap justify-between gap-1">
                            <span>{month} · +{money(applied)}</span>
                            <span>{money(1000 - paid - applied)} due</span>
                        </div>
                        <div aria-hidden className="flex h-2 overflow-hidden rounded-full bg-foreground/10">
                            <span className="bg-foreground/30" style={{ width: `${paid / 10}%` }} />
                            <span className="bg-blue-600 dark:bg-blue-400" style={{ width: `${applied / 10}%` }} />
                        </div>
                    </div>
                ))}
                <p className="pt-1 text-base tracking-tight">{money(june + july)} applied · {money(credit)} in credit</p>
            </div>
            <figcaption className="text-xs leading-5 text-muted-3">The shaded half of June was paid earlier. Blue shows this payment.</figcaption>
        </figure>
    )
}

export function Receipt() {
    const [fixed, setFixed] = useState(false)
    return (
        <figure className="motus-demo text-sm">
            <div className="motus-options" role="group" aria-label="Receipt calculation">
                {['Before fix', 'After fix'].map((label, i) => (
                    <button key={label} aria-pressed={fixed === (i === 1)} onClick={() => setFixed(i === 1)}>{label}</button>
                ))}
            </div>
            <div aria-live="polite" className="mt-6 space-y-3 font-mono text-xs sm:text-sm">
                <p className="flex justify-between">Collected <span>₹1,180</span></p>
                <p className="flex justify-between">{fixed ? 'Net fee' : 'Fee including tax'} <span>{fixed ? '₹1,000' : '₹1,180'}</span></p>
                <p className="flex justify-between">Tax (18%) <span>₹180</span></p>
                <p className="flex justify-between pt-2 text-base">Printed total <span className={fixed ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-700 dark:text-red-400'}>{fixed ? '₹1,180' : '₹1,360'}</span></p>
                <p className="pt-2 font-sans text-sm">{fixed ? 'Matches the payment. Tax is shown once.' : '₹180 too high. Tax was added twice.'}</p>
            </div>
        </figure>
    )
}
