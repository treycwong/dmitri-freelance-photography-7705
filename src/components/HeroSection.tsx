import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'

export function HeroSection() {
  return (
    <section className="relative min-h-[100dvh] flex flex-col justify-end pb-16 md:pb-24 px-6 md:px-10">
      <div className="mx-auto max-w-[1400px] w-full">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-16 items-end">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.1 }}
              className="font-display text-5xl md:text-7xl lg:text-8xl font-bold tracking-tighter leading-[0.9] text-zinc-900"
            >
              Dmitri
              <br />
              Volkov
            </motion.h1>
          </div>

          <div className="md:pb-2">
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
              className="text-base md:text-lg text-zinc-600 leading-relaxed max-w-md"
            >
              Freelance photographer documenting architecture, portraiture, and the quiet poetry of everyday spaces. Based in Berlin, working worldwide.
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="mt-8 flex items-center gap-3 text-zinc-400"
            >
              <ArrowDown size={16} className="animate-bounce" />
              <span className="text-xs uppercase tracking-widest font-medium">Scroll to explore</span>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Subtle background texture */}
      <div className="absolute inset-0 -z-10 opacity-[0.03] pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,_#000_1px,_transparent_1px)] bg-[length:24px_24px]" />
      </div>
    </section>
  )
}
