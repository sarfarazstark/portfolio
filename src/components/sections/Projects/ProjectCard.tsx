import { Link } from 'react-router-dom'
import ProjectGallery from './ProjectGallery'
import { motion } from 'framer-motion'
import { ArrowRight, ArrowUpRight, GlobeIcon, Github } from 'lucide-react'
import type { Project } from '@/types/portfolio'
import { cn } from '@/lib/utils'
import { Chip } from '@/components/ui/sheet'

const actionClass = 'btn-bevel group/link inline-flex items-center gap-1.25 rounded-lg py-1 pr-2 pl-2.5 text-xs font-normal text-foreground transition-shadow duration-300 ease-spring'

/**
 * Split row: screenshot on one side, copy on the other. `flip` swaps the
 * sides so consecutive rows alternate, matching the sheet's rhythm.
 */
const ProjectCard = ({
    project,
    flip = false,
    revealOnScroll = true,
}: {
    project: Project
    flip?: boolean
    revealOnScroll?: boolean
}) => (
    <motion.article
        initial={revealOnScroll ? { opacity: 0, y: 18 } : false}
        whileInView={revealOnScroll ? { opacity: 1, y: 0 } : undefined}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
        // Let the list finish moving vertically before swapping sides.
        className="hl grid min-h-76 grid-cols-1 md:grid-cols-2 md:motion-safe:*:transition-transform md:motion-safe:*:delay-200 md:motion-safe:*:duration-300 md:motion-safe:*:ease-in-out"
    >
        {/* Image fills its half edge to edge: no padding, no inner frame. */}
        <div
            className={cn(
                'group relative z-1 overflow-hidden bg-surface-2 lg:min-h-76 aspect-4/3 md:aspect-auto',
                flip && 'md:translate-x-full',
            )}
        >
            <ProjectGallery project={project} />
            {/* The photo is opaque, so it covers the ring .sheet-frame draws
                under the card. --border is 10% ink, which vanishes over art,
                so this edge takes the foreground colour instead: dark on a
                light photo, light on a dark one. */}
            <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 ring-1 ring-foreground/20 ring-inset"
            />
        </div>

        <div
            className={cn(
                'flex flex-col justify-center px-4 py-5 sm:px-6 md:py-6',
                flip && 'md:-translate-x-full',
            )}
        >
            <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-3">
                <h3 className="text-lg font-medium tracking-[-0.01em]">
                    {project.title}
                </h3>
            </div>

            <p className="prose-body mt-2 text-[13.5px] text-muted-2 text-pretty">
                {project.description}
            </p>

            <div className="mt-3.5 flex flex-wrap gap-1.75">
                {project.techStack.map((tech) => (
                    <Chip key={tech} className="text-[11.5px]">
                        {tech}
                    </Chip>
                ))}
            </div>

            <div className="mt-4 flex flex-wrap gap-1.5">
                {project.links.github && (
                    <LinkChip
                        href={project.links.github}
                        label="Source"
                        srLabel={`${project.title} source on GitHub`}
                        icon={<Github />}
                    />
                )}
                {project.links.live && project.links.live !== '#' && (
                    <LinkChip
                        href={project.links.live}
                        label="Visit"
                        srLabel={`Visit ${project.title}`}
                        icon={<GlobeIcon />}
                    />
                )}
                {project.slug === 'motus-gym-management' && (
                    <Link className={actionClass} to="/projects/motus">
                        Read case study <ArrowRight aria-hidden className="size-3 text-muted-4" />
                    </Link>
                )}
            </div>
        </div>
    </motion.article>
)

function LinkChip({
    href,
    label,
    srLabel,
    icon,
}: {
    href: string
    label: string
    /** Distinct accessible name; the visible label repeats across cards. */
    srLabel?: string
    icon: React.ReactNode
}) {
    return (
        <a
            href={href}
            target="_blank"
            rel="noreferrer"
            className={actionClass}
        >
            <span className="size-3 text-muted-foreground [&>svg]:size-3">
                {icon}
            </span>
            <span className="sr-only">{srLabel ?? label}</span>
            <span aria-hidden="true">{label}</span>
            <ArrowUpRight className="size-3 text-muted-4 transition-transform duration-300 ease-spring group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 group-hover/link:text-foreground" />
        </a>
    )
}

export default ProjectCard
