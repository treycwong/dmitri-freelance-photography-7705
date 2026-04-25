import { Link } from 'react-router-dom'
import { ArrowUpRight } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-zinc-200/60 bg-zinc-50">
      <div className="mx-auto max-w-[1400px] px-6 py-12 md:px-10 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-8">
          <div>
            <Link
              to="/"
              className="font-display text-lg font-semibold tracking-tight text-zinc-900"
            >
              Dmitri Volkov
            </Link>
            <p className="mt-3 text-sm text-zinc-500 max-w-xs leading-relaxed">
              Freelance photographer based in Berlin. Available for commissions and collaborations worldwide.
            </p>
          </div>

          <div className="flex flex-col md:items-end gap-4">
            <a
              href="mailto:hello@dmitrivolkov.com"
              className="group inline-flex items-center gap-1 text-sm font-medium text-zinc-900 hover:text-zinc-600 transition-colors duration-300"
            >
              hello@dmitrivolkov.com
              <ArrowUpRight size={14} className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            <div className="flex gap-6 text-sm text-zinc-500">
              <a href="#" className="hover:text-zinc-900 transition-colors duration-300">Instagram</a>
              <a href="#" className="hover:text-zinc-900 transition-colors duration-300">Behance</a>
              <a href="#" className="hover:text-zinc-900 transition-colors duration-300">LinkedIn</a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-zinc-200/60 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <p className="text-xs text-zinc-400">
            © {new Date().getFullYear()} Dmitri Volkov. All rights reserved.
          </p>
          <div className="flex gap-6 text-xs text-zinc-400">
            <Link to="/" className="hover:text-zinc-600 transition-colors duration-300">Home</Link>
            <Link to="/projects" className="hover:text-zinc-600 transition-colors duration-300">Projects</Link>
            <Link to="/contact" className="hover:text-zinc-600 transition-colors duration-300">Contact</Link>
          </div>
        </div>
      </div>
    </footer>
  )
}
