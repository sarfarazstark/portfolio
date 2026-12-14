import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'
import type { PortfolioData, Skill } from '@/types/portfolio'
import { projectCounts, techKey } from '@/hooks/useProjectFilter'
import { Chip, SectionHeader } from '@/components/ui/sheet'

function SkillChip({ skill }: { skill: Skill }) {
    const key = techKey(skill.name)
    const count = projectCounts.get(key)
    const chip = (
        <Chip
            icon={skill.icon && (
                <img
                    src={`/icons/${skill.icon}.svg`}
                    alt=""
                    width={16}
                    height={16}
                    loading="lazy"
                    decoding="async"
                    className="size-4"
                />
            )}
        >
            {skill.name}
            {count && <ArrowUpRight aria-hidden="true" className="size-3" />}
        </Chip>
    )
    if (!count) return chip

    const description = `${count} ${count === 1 ? 'project' : 'projects'}`
    return (
        <Link
            to={`/projects?tech=${encodeURIComponent(key)}`}
            aria-label={`${skill.name}: ${description}`}
            className="group relative inline-flex rounded-lg focus-visible:outline-2 focus-visible:outline-offset-2"
        >
            {chip}
            <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-full left-1/2 mb-2 w-max -translate-x-1/2 translate-y-1 rounded-md bg-foreground px-2 py-1 text-xs text-background opacity-0 transition-[opacity,translate] duration-150 ease-out group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100 motion-reduce:transition-none"
            >
                {description}
            </span>
        </Link>
    )
}

const Skills = ({ skills }: Pick<PortfolioData, 'skills'>) => {
    return (
        <section id="skills">
            <SectionHeader>Skills</SectionHeader>
            <div className="hl divide-y divide-border">
                {Object.entries(skills).map(([category, items]) => (
                    <div
                        key={category}
                        className="grid divide-y divide-border sm:grid-cols-[11rem_1fr] sm:divide-x sm:divide-y-0"
                    >
                        <h3 className="flex items-center px-4 py-2 text-sm font-medium sm:px-6">
                            {category}
                        </h3>
                        <div className="flex flex-wrap gap-1.75 px-4 py-3 sm:px-6">
                            {items.map((skill, index) => (
                                <motion.div
                                    key={skill.name}
                                    className="relative hover:z-10 focus-within:z-10"
                                    initial={{ opacity: 0, y: 10, scale: 0.82 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true, margin: '-40px' }}
                                    transition={{
                                        duration: 0.55,
                                        delay: index * 0.038,
                                        ease: [0.34, 1.56, 0.64, 1],
                                    }}
                                >
                                    <SkillChip skill={skill} />
                                </motion.div>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </section>
    )
}

export default Skills
