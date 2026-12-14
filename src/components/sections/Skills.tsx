import { motion } from 'framer-motion'
import type { PortfolioData } from '@/types/portfolio'
import { Chip, SectionHeader } from '@/components/ui/sheet'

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
                                    initial={{ opacity: 0, y: 10, scale: 0.82 }}
                                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                                    viewport={{ once: true, margin: '-40px' }}
                                    transition={{
                                        duration: 0.55,
                                        delay: index * 0.038,
                                        ease: [0.34, 1.56, 0.64, 1],
                                    }}
                                >
                                    <Chip
                                        icon={
                                            skill.icon && (
                                                <img
                                                    src={`/icons/${skill.icon}.svg`}
                                                    alt=""
                                                    width={16}
                                                    height={16}
                                                    loading="lazy"
                                                    decoding="async"
                                                    className="size-4"
                                                />
                                            )
                                        }
                                    >
                                        {skill.name}
                                    </Chip>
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
