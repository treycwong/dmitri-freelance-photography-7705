import { HeroSection } from '../components/HeroSection'
import { ProjectGrid } from '../components/ProjectGrid'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export function HomePage() {
  return (
    <>
      <HeroSection />
      
      <ProjectGrid />

      <section className="px-6 py-16 md:px-10 md:py-24 border-t border-zinc-200/60">
        <div className="mx-auto max-w-[1400px]">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          >
            <div className="max-w-lg">
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-tight text-zinc-900">
                Open for commissions
              </h2>
              <p className="mt-4 text-zinc-600 leading-relaxed">
                I collaborate with studios, agencies, and publications on projects that require a quiet, considered approach to visual storytelling.
              </p>
            </div>
            <Link
              to="/contact"
              className="group inline-flex items-center gap-2 rounded-md border border-zinc-900 bg-transparent px-6 py-3.5 text-sm font-medium text-zinc-900 transition-all duration-300 hover:bg-zinc-900 hover:text-white active:scale-[0.98]"
            >
              Start a conversation
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}
