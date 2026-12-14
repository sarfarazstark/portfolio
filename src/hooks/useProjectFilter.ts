import { useSearchParams } from 'react-router-dom'
import { projects, skills } from '@/data/portfolio.json'

// Project cards include versions (React 19, Tailwind CSS v4); filters don't.
export function techKey(name: string) {
    return name.toLowerCase().replace(/ v?\d+(\.\d+)*$/, '').replace(/^react\.js$/, 'react').replaceAll('.', '').replaceAll(' ', '-')
}

const labels = new Map<string, string>()
for (const { name } of Object.values(skills).flat()) labels.set(techKey(name), name)
for (const project of projects) {
    for (const tag of project.tags) labels.set(techKey(tag), tag)
}

const projectKeys = new Map(projects.map((project) => [
    project.id, new Set([...project.tags, ...project.techStack].map(techKey)),
]))

export const projectCounts = new Map<string, number>()
for (const keys of projectKeys.values()) {
    for (const key of keys) projectCounts.set(key, (projectCounts.get(key) ?? 0) + 1)
}

export const allTags = [...labels.values()].filter((tag) => projectCounts.has(techKey(tag))).sort()

export function useProjectFilter() {
    const [params, setParams] = useSearchParams()
    const selectedTags = allTags.filter((tag) => params.has('tech', techKey(tag)))

    function update(tags: string[]) {
        const next = new URLSearchParams(params)
        next.delete('tech')
        for (const tag of tags) next.append('tech', techKey(tag))
        setParams(next)
    }

    function toggleTag(tag: string) {
        if (tag === 'All') return update([])
        update(selectedTags.includes(tag)
            ? selectedTags.filter((item) => item !== tag)
            : [...selectedTags, tag])
    }

    return { selectedTags, toggleTag, resetFilters: () => update([]) }
}

export function matchesFilters(id: string, tags: string[]) {
    return !tags.length || tags.some((tag) => projectKeys.get(id)?.has(techKey(tag)))
}
