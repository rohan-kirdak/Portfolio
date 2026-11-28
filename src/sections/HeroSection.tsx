'use client'

import { motion, useScroll, useTransform } from 'framer-motion'
import { useRef } from 'react'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import NextImage from 'next/image'
import { profileInfo } from '@/data/portfolio'

const identitySpecs = [
  { label: 'Focus', value: 'MERN, AI/ML & AWS' },
  { label: 'Degree', value: 'B.E. CS (Honours, AIML)' },
  { label: 'Location', value: 'Pune, Maharashtra, IN' },
  { label: 'Status', value: 'Open to Full-Time Roles' },
]

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '10%'])

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen pt-24 pb-16 md:pt-28 md:pb-20 px-6 md:px-12 overflow-hidden bg-[#F6F5F0] architectural-grid flex items-center"
    >
      {/* Delicate Paper Grain + Ambient Warm Indigo Wash */}
      <div className="absolute inset-0 bg-grain pointer-events-none" />
      <div
        className="absolute -top-40 right-[-10%] w-[680px] h-[680px] rounded-full pointer-events-none opacity-60"
        style={{
          background: 'radial-gradient(circle, rgba(79,70,229,0.08) 0%, rgba(246,245,240,0) 70%)',
        }}
      />

      <div className="max-w-7xl mx-auto w-full relative z-10 flex flex-col justify-center gap-8 md:gap-10">
        {/* Top Editorial Metadata Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="border-y border-[#141413]/12 py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-[11px] font-mono uppercase tracking-[0.14em] text-[#57564F]"
        >
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-[#141413] font-semibold">Rohan Kirdak</span>
            <span className="text-[#8A887E]">/</span>
            <span>{profileInfo.title}</span>
          </div>
          <div className="flex items-center gap-2 text-[#141413]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#4F46E5] animate-pulse" />
            <span>{profileInfo.badge}</span>
          </div>
        </motion.div>

        {/* Oversized Editorial Headline */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-6xl"
        >
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.4rem] font-semibold tracking-[-0.035em] leading-[1.05] text-[#141413]">
            {profileInfo.headlinePrefix}{' '}
            <span className="font-serif italic font-normal text-[#4F46E5] tracking-[-0.02em]">
              {profileInfo.headlineAccent}
            </span>
          </h1>
        </motion.div>

        {/* Asymmetric 12-Column Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 md:gap-10 lg:gap-8 items-center">
          {/* Left Narrative & CTAs (Cols 1-5) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 flex flex-col justify-center space-y-6 text-left"
          >
            {/* Subtle Professional Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 self-start px-3.5 py-1.5 rounded-full bg-[#EDEBE4] border border-[#141413]/10 text-[11px] font-mono text-[#141413]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-600 animate-pulse" />
              <span>Available for Full-Time Roles · Pune / Remote</span>
            </div>

            <p className="text-base md:text-lg text-[#57564F] leading-relaxed max-w-md font-normal">
              {profileInfo.bio}
            </p>

            {/* Refined CTA Arrangement */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2.5 px-6 py-3.5 rounded-full bg-[#141413] text-[#F6F5F0] text-xs font-medium tracking-wide hover:bg-[#4F46E5] transition-colors duration-300"
              >
                <span>Explore Selected Work</span>
                <ArrowDownRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </a>

              <a
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                download="Rohan_Kirdak_Resume.pdf"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-[#141413]/20 text-[#141413] text-xs font-medium tracking-wide hover:border-[#141413] hover:bg-[#EDEBE4] transition-all duration-200"
              >
                <span>Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            {/* Balanced Direct Links */}
            <div className="pt-5 border-t border-[#141413]/10 grid grid-cols-3 gap-3 max-w-sm text-xs font-mono text-[#57564F]">
              <a
                href={profileInfo.github}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 border border-[#141413]/10 bg-[#EDEBE4]/50 hover:border-[#4F46E5]/50 hover:text-[#4F46E5] transition-colors inline-flex items-center justify-between rounded-sm"
              >
                <span>GitHub</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={profileInfo.linkedin}
                target="_blank"
                rel="noreferrer"
                className="py-2 px-3 border border-[#141413]/10 bg-[#EDEBE4]/50 hover:border-[#4F46E5]/50 hover:text-[#4F46E5] transition-colors inline-flex items-center justify-between rounded-sm"
              >
                <span>LinkedIn</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
              <a
                href={`mailto:${profileInfo.email}`}
                className="py-2 px-3 border border-[#141413]/10 bg-[#EDEBE4]/50 hover:border-[#4F46E5]/50 hover:text-[#4F46E5] transition-colors inline-flex items-center justify-between rounded-sm"
              >
                <span>Email</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Center Architectural Portrait Frame (Cols 6-9) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-4"
          >
            <div className="relative aspect-[4/5] w-full max-w-sm mx-auto lg:max-w-none bg-[#E6E3DA] border border-[#141413]/12 overflow-hidden group">
              <motion.div style={{ y: imageY }} className="relative w-full h-full">
                <NextImage
                  src="/rohan-hero.png"
                  alt="Rohan Kirdak"
                  fill
                  priority
                  sizes="(max-width: 1024px) 90vw, 33vw"
                  className="object-cover object-top scale-[1.02] group-hover:scale-[1.05] transition-transform duration-700 ease-out"
                />
              </motion.div>

              {/* Editorial Corner Caption */}
              <div className="absolute bottom-0 inset-x-0 px-4 py-3 bg-gradient-to-t from-[#141413]/75 via-[#141413]/30 to-transparent flex items-center justify-between text-[10px] font-mono uppercase tracking-[0.14em] text-[#F6F5F0]">
                <span>Fig. 01 — Portrait</span>
                <span>Pune, IN</span>
              </div>
            </div>
          </motion.div>

          {/* Right Technical Identity Index (Cols 10-12) */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3"
          >
            <div className="border-t border-[#141413]/12 divide-y divide-[#141413]/12">
              {identitySpecs.map((spec) => (
                <div key={spec.label} className="py-3.5 flex flex-col gap-1 text-left">
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8A887E]">
                    {spec.label}
                  </span>
                  <span className="text-xs font-medium text-[#141413]">{spec.value}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
