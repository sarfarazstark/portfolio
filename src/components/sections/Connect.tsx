import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import type { Social } from '@/types/portfolio'
import { RollPill } from './Hero'
import { SectionHeader } from '@/components/ui/sheet'
import {
    Check,
    Copy,
    Github,
    Linkedin,
    Mail,
    ArrowUpRight,
    FileText,
} from 'lucide-react'

const ICONS: Record<string, React.ReactNode> = {
    GitHub: <Github />,
    LinkedIn: <Linkedin />,
    Email: <Mail />,
    X: <ArrowUpRight />,
    Twitter: <ArrowUpRight />,
    Medium: <FileText />,
}

/**
 * Connect block above Experience: same header treatment as the other
 * sections, links left-aligned in a wrapping row.
 */
const Connect = ({
    socials,
    resume,
}: {
    socials: Social[]
    resume: string
}) => {
    return (
        <section id="connect">
            <SectionHeader>Connect</SectionHeader>
            <motion.div
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="hl flex flex-wrap items-center gap-1.75 px-4 py-5 sm:px-6.5"
            >
                <RollPill
                    href={resume}
                    download="Md-Sarfaraz-Alam-Resume.pdf"
                    icon={<FileText />}
                >
                    Resume
                </RollPill>
                {socials.map((social) => social.platform === 'Email' ? (
                    <EmailActions key={social.platform} email={social.url} />
                ) : (
                    <RollPill
                        key={social.platform}
                        href={social.url}
                        icon={ICONS[social.platform] ?? <ArrowUpRight />}
                    >
                        {social.platform}
                    </RollPill>
                ))}
            </motion.div>
        </section>
    )
}

export default Connect

function EmailActions({ email }: { email: string }) {
    const [status, setStatus] = useState<'idle' | 'copying' | 'copied' | 'failed'>('idle')
    useEffect(() => {
        if (status !== 'copied') return
        const timer = setTimeout(() => setStatus('idle'), 1800)
        return () => clearTimeout(timer)
    }, [status])

    async function copy() {
        setStatus('copying')
        try {
            await navigator.clipboard.writeText(email)
            setStatus('copied')
        } catch {
            setStatus('failed')
        }
    }

    return (
        <>
            <span role="group" aria-label="Email" className="btn-bevel inline-flex rounded-lg [&>a]:rounded-r-none [&>a]:shadow-none! [&>a]:bg-transparent!">
                <RollPill href={`mailto:${email}`} icon={ICONS.Email}>{email}</RollPill>
                <button
                    type="button"
                    aria-label={`Copy ${email}`}
                    title={`Copy ${email}`}
                    className="grid size-8.5 cursor-pointer place-items-center rounded-r-lg border-l border-border text-foreground"
                    disabled={status === 'copying'}
                    onClick={copy}
                >
                    {status === 'copied' ? (
                        <Check size={15} className="text-green-600 dark:text-green-400" />
                    ) : (
                        <Copy size={15} />
                    )}
                </button>
            </span>
            <span role="status" className={status === 'failed' ? 'w-full text-xs' : 'sr-only'}>
                {status === 'copied' && 'Email copied'}
                {status === 'failed' && <>Copy failed. Select the address: <span className="select-all break-all">{email}</span></>}
            </span>
        </>
    )
}
