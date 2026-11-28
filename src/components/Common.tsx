'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, ArrowUpRight, ArrowUp } from 'lucide-react'
import { profileInfo } from '@/data/portfolio'

const navLinks = [
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Experience', href: '#experience' },
  { name: 'Work', href: '#projects' },
  { name: 'Leadership', href: '#leadership' },
  { name: 'Contact', href: '#contact' },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#F6F5F0]/88 backdrop-blur-md border-b border-[#141413]/10 py-3.5'
            : 'bg-transparent py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Brand Monogram */}
          <a href="#" className="flex items-center gap-2.5 group">
            <span className="w-2 h-2 rounded-full bg-[#4F46E5] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-mono text-xs font-medium tracking-[0.16em] uppercase text-[#141413]">
              Rohan Kirdak
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-medium text-[#57564F] hover:text-[#141413] transition-colors relative py-1 group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-[#4F46E5] group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </nav>

          {/* Desktop Resume CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              download="Rohan_Kirdak_Resume.pdf"
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium text-[#141413] border border-[#141413]/20 hover:border-[#141413] hover:bg-[#141413] hover:text-[#F6F5F0] rounded-full transition-all duration-200"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Mobile Menu Trigger */}
          <button
            type="button"
            aria-label="Open navigation menu"
            onClick={() => setMobileMenuOpen(true)}
            className="lg:hidden p-2 text-[#141413] hover:text-[#4F46E5] transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Editorial Full-Screen Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 bg-[#F6F5F0] z-[100] flex flex-col justify-between p-6 md:p-10 lg:hidden"
          >
            <div className="flex items-center justify-between border-b border-[#141413]/10 pb-5">
              <span className="font-mono text-xs tracking-[0.16em] uppercase text-[#141413]">
                Rohan Kirdak
              </span>
              <button
                type="button"
                aria-label="Close navigation menu"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-[#141413] border border-[#141413]/15 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex flex-col divide-y divide-[#141413]/10 my-auto">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-4 flex items-center justify-between text-2xl font-medium tracking-tight text-[#141413] hover:text-[#4F46E5] transition-colors"
                >
                  <span>{link.name}</span>
                  <span className="font-mono text-xs text-[#8A887E]">0{idx + 1}</span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 border-t border-[#141413]/10 flex flex-col gap-4">
              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                download="Rohan_Kirdak_Resume.pdf"
                className="w-full py-3.5 bg-[#141413] text-[#F6F5F0] text-xs font-medium tracking-wide rounded-full flex items-center justify-center gap-2"
              >
                <span>Download Resume</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <div className="flex justify-center gap-6 text-xs font-mono text-[#57564F]">
                <a href={profileInfo.github} target="_blank" rel="noreferrer" className="hover:text-[#141413]">
                  GitHub ↗
                </a>
                <a href={profileInfo.linkedin} target="_blank" rel="noreferrer" className="hover:text-[#141413]">
                  LinkedIn ↗
                </a>
                <a href={`mailto:${profileInfo.email}`} className="hover:text-[#141413]">
                  Email ↗
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <footer className="bg-[#141413] text-[#F6F5F0] border-t border-white/10 py-14 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          <div className="md:col-span-6 space-y-4 text-left">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#4F46E5]" />
              <h3 className="font-mono text-xs tracking-[0.16em] uppercase text-[#F6F5F0]">
                Rohan Kirdak
              </h3>
            </div>
            <p className="text-sm text-[#A8A69E] max-w-md leading-relaxed">
              {profileInfo.footerBio}
            </p>
            <div className="flex flex-wrap gap-6 pt-2 text-xs font-mono text-[#D6D4CC]">
              <a
                href={profileInfo.github}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#818CF8] transition-colors inline-flex items-center gap-1"
              >
                GitHub <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={profileInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="hover:text-[#818CF8] transition-colors inline-flex items-center gap-1"
              >
                LinkedIn <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${profileInfo.email}`}
                className="hover:text-[#818CF8] transition-colors inline-flex items-center gap-1"
              >
                Email <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3 text-left">
            <h4 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8A887E] mb-4">
              Index
            </h4>
            <ul className="space-y-2 text-xs text-[#D6D4CC]">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <a href={link.href} className="hover:text-white transition-colors">
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 text-left">
            <h4 className="font-mono text-[11px] tracking-[0.16em] uppercase text-[#8A887E] mb-4">
              Disciplines
            </h4>
            <ul className="space-y-2 text-xs text-[#A8A69E]">
              {profileInfo.focusAreas.map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 text-xs font-mono text-[#8A887E]">
          <p>&copy; {new Date().getFullYear()} Rohan Kirdak. Engineered in Pune, India.</p>
          <button
            type="button"
            onClick={scrollToTop}
            className="text-[#D6D4CC] hover:text-white transition-colors cursor-pointer"
          >
            Back to top ↑
          </button>
        </div>
      </div>
    </footer>
  )
}

export function ScrollProgress() {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    const updateProgress = () => {
      const scrollTop = window.scrollY
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      const scrolled = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0
      setProgress(scrolled)
    }

    window.addEventListener('scroll', updateProgress, { passive: true })
    return () => window.removeEventListener('scroll', updateProgress)
  }, [])

  return (
    <div
      className="fixed top-0 left-0 h-[2px] bg-[#4F46E5] z-[9999] transition-[width] duration-75"
      style={{ width: `${progress}%` }}
    />
  )
}

export function BackToTopButton() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <button
      type="button"
      onClick={scrollToTop}
      aria-label="Back to top"
      title="Back to top"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#141413] text-[#F6F5F0] border border-white/15 shadow-lg hover:bg-[#4F46E5] hover:border-[#4F46E5] transition-all duration-200 text-xs font-mono uppercase tracking-[0.12em] cursor-pointer"
    >
      <ArrowUp className="w-3.5 h-3.5" />
      <span className="hidden sm:inline">Top</span>
    </button>
  )
}

export default Navbar
