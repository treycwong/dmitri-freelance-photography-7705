import { projects } from '../data/projects'
import { ProjectCard } from './ProjectCard'

export function ProjectGrid() {
  return (
    <section className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-12 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
          <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
            Selected Work
          </h2>
          <p className="text-sm text-zinc-500 max-w-sm">
            A curated collection of recent commissions and personal projects across architecture, portraiture, and documentary work.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  )
}
