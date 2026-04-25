import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowLeft, Calendar, MapPin, User } from 'lucide-react'
import { projects } from '../data/projects'

export function ProjectDetailPage() {
  const { id } = useParams<{ id: string }>()
  const project = projects.find((p) => p.id === id)

  if (!project) {
    return (
      <div className="mx-auto max-w-[1400px] px-6 py-24 md:px-10">
        <h2 className="font-display text-2xl font-semibold text-zinc-900">Project not found</h2>
        <Link to="/projects" className="mt-4 inline-flex items-center gap-2 text-sm font-medium text-zinc-600 hover:text-zinc-900">
          <ArrowLeft size={16} /> Back to projects
        </Link>
      </div>
    )
  }

  return (
    <article>
      {/* Hero Image */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative aspect-[16/9] w-full bg-zinc-200 md:aspect-[21/9]"
      >
        <img
          src={project.thumbnail}
          alt={project.title}
          className="h-full w-full object-cover"
        />
      </motion.div>

      {/* Content */}
      <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
        >
          <Link
            to="/projects"
            className="group mb-10 inline-flex items-center gap-2 text-sm font-medium text-zinc-500 hover:text-zinc-900 transition-colors duration-300"
          >
            <ArrowLeft size={14} className="transition-transform duration-300 group-hover:-translate-x-1" />
            All Projects
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-12 lg:gap-20">
            <div>
              <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-[0.95]">
                {project.title}
              </h1>
              <p className="mt-8 text-lg text-zinc-600 leading-relaxed max-w-2xl">
                {project.description}
              </p>
            </div>

            <aside className="space-y-6">
              <div className="flex items-start gap-3">
                <Calendar size={18} className="mt-0.5 text-zinc-400" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Date</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900">{project.date}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="mt-0.5 text-zinc-400" />
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Location</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900">{project.location}</p>
                </div>
              </div>
              {project.client && (
                <div className="flex items-start gap-3">
                  <User size={18} className="mt-0.5 text-zinc-400" />
                  <div>
                    <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Client</p>
                    <p className="mt-1 text-sm font-medium text-zinc-900">{project.client}</p>
                  </div>
                </div>
              )}
              <div className="pt-6 border-t border-zinc-200/60">
                <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Category</p>
                <p className="mt-1 text-sm font-medium text-zinc-900">{project.category}</p>
              </div>
            </aside>
          </div>
        </motion.div>

        {/* Image Gallery */}
        <div className="mt-16 md:mt-24 grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
          {project.images.map((image, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{
                duration: 0.6,
                ease: [0.16, 1, 0.3, 1],
                delay: index * 0.15,
              }}
              className={`overflow-hidden bg-zinc-200 ${index === 0 ? 'md:col-span-2' : ''}`}
            >
              <img
                src={image}
                alt={`${project.title} — image ${index + 1}`}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </motion.div>
          ))}
        </div>

        {/* Next Project */}
        <div className="mt-20 md:mt-32 flex justify-between items-center border-t border-zinc-200/60 pt-10">
          <span className="text-sm text-zinc-400">Thank you for viewing</span>
          <Link
            to="/projects"
            className="text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors duration-300 underline underline-offset-4"
          >
            Back to all projects
          </Link>
        </div>
      </div>
    </article>
  )
}
