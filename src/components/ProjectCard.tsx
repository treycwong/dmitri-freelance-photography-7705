import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import type { Project } from '../data/projects'

interface ProjectCardProps {
  project: Project
  index: number
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{
        duration: 0.6,
        ease: [0.16, 1, 0.3, 1],
        delay: index * 0.1,
      }}
    >
      <Link to={`/projects/${project.id}`} className="group block">
        <div className="relative aspect-[4/5] overflow-hidden bg-zinc-200">
          <img
            src={project.thumbnail}
            alt={project.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-zinc-900/0 transition-colors duration-500 group-hover:bg-zinc-900/10" />
          
          <div className="absolute top-4 right-4 opacity-0 translate-y-2 transition-all duration-300 group-hover:opacity-100 group-hover:translate-y-0">
            <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/90 backdrop-blur-sm text-zinc-900">
              <ArrowUpRight size={18} />
            </div>
          </div>
        </div>

        <div className="mt-5 flex items-start justify-between gap-4">
          <div>
            <h3 className="font-display text-lg font-semibold tracking-tight text-zinc-900 group-hover:text-zinc-600 transition-colors duration-300">
              {project.title}
            </h3>
            <p className="mt-1 text-sm text-zinc-500">{project.category}</p>
          </div>
          <span className="mt-1 text-xs text-zinc-400 font-medium">{project.date}</span>
        </div>
      </Link>
    </motion.article>
  )
}
