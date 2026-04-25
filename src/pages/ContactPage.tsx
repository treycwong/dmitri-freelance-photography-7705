import { motion } from 'framer-motion'
import { Mail, MapPin, Clock } from 'lucide-react'
import { ContactForm } from '../components/ContactForm'

export function ContactPage() {
  return (
    <div className="px-6 py-16 md:px-10 md:py-24">
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-24">
          {/* Left Column — Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight text-zinc-900 leading-[0.95]">
              Let's work
              <br />
              together
            </h1>
            <p className="mt-6 text-zinc-600 leading-relaxed max-w-md">
              Whether you have a defined brief or a rough idea, I am happy to discuss how we can collaborate. I typically respond within 48 hours.
            </p>

            <div className="mt-12 space-y-6">
              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Email</p>
                  <a
                    href="mailto:hello@dmitrivolkov.com"
                    className="mt-1 block text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors duration-300"
                  >
                    hello@dmitrivolkov.com
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Location</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900">Berlin, Germany</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-zinc-200 text-zinc-600">
                  <Clock size={18} />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-zinc-400 font-medium">Availability</p>
                  <p className="mt-1 text-sm font-medium text-zinc-900">Open for Q2 commissions</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Form */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
            className="lg:pt-4"
          >
            <ContactForm />
          </motion.div>
        </div>
      </div>
    </div>
  )
}
