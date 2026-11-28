'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, Mail } from 'lucide-react'
import {
  experience as experienceData,
  education as educationData,
  leadership as leadershipData,
  profileInfo,
} from '@/data/portfolio'

export function AboutSection() {
  return (
    <section
      id="about"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#F6F5F0] border-t border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 text-left space-y-6"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57564F] block">
              01 / About
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#141413] leading-tight">
              Engineering with clarity,{' '}
              <span className="font-serif italic font-normal text-[#4F46E5]">
                precision &amp; scale.
              </span>
            </h2>
            <p className="font-mono text-xs text-[#57564F]">
              Pune, Maharashtra, India
            </p>
          </motion.div>

          {/* Right Storytelling & Capabilities */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-8 text-left space-y-12"
          >
            <p className="text-xl md:text-2xl text-[#141413] leading-[1.5] font-normal tracking-[-0.015em]">
              {profileInfo.aboutIntro}
            </p>

            {/* 3-Column Hairline Capability Index */}
            <div className="grid grid-cols-1 sm:grid-cols-3 border-t border-[#141413]/12 pt-8 gap-8">
              {profileInfo.highlights.map((highlight, idx) => (
                <div key={highlight.title} className="space-y-2">
                  <span className="font-mono text-[11px] text-[#4F46E5]">
                    0{idx + 1}
                  </span>
                  <h3 className="text-base font-semibold text-[#141413] tracking-tight">
                    {highlight.title}
                  </h3>
                  <p className="text-xs text-[#57564F] leading-relaxed">
                    {highlight.desc}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#F6F5F0] border-t border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-left space-y-3"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57564F] block">
            03 / Experience
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#141413]">
            Career{' '}
            <span className="font-serif italic font-normal text-[#4F46E5]">
              Timeline
            </span>
          </h2>
        </motion.div>

        {/* Editorial Ledger Timeline */}
        <div className="border-t border-[#141413]/12 divide-y divide-[#141413]/12">
          {experienceData.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.06 }}
              className="py-8 px-2 md:px-4 -mx-2 md:-mx-4 grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start hover:bg-[#EDEBE4]/60 transition-colors text-left"
            >
              <div className="md:col-span-3 flex items-center justify-between md:block space-y-1">
                <p className="font-mono text-xs text-[#141413] font-medium">
                  {item.duration}
                </p>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#4F46E5] block">
                  {item.type}
                </span>
              </div>

              <div className="md:col-span-4 space-y-1">
                <h3 className="text-lg md:text-xl font-semibold tracking-tight text-[#141413]">
                  {item.position}
                </h3>
                <p className="text-sm font-medium text-[#57564F]">{item.company}</p>
              </div>

              <p className="md:col-span-5 text-sm text-[#57564F] leading-relaxed">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function LeadershipSection() {
  return (
    <section
      id="leadership"
      className="py-24 md:py-28 px-6 md:px-12 bg-[#EDEBE4] border-t border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="mb-14 text-left space-y-3"
        >
          <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57564F] block">
            05 / Leadership &amp; Community
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#141413]">
            Initiatives &amp;{' '}
            <span className="font-serif italic font-normal text-[#4F46E5]">
              Ambassador Roles
            </span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {leadershipData.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="p-8 md:p-10 bg-[#F6F5F0] border border-[#141413]/12 flex flex-col justify-between gap-6 text-left hover:border-[#4F46E5]/40 transition-colors"
            >
              <div className="flex items-center justify-between border-b border-[#141413]/10 pb-4">
                <span className="font-mono text-xs text-[#4F46E5]">
                  0{idx + 1} / LEADERSHIP
                </span>
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#57564F]">
                  {item.organization}
                </span>
              </div>

              <div className="space-y-3">
                <h3 className="text-2xl font-semibold tracking-tight text-[#141413]">
                  {item.title}
                </h3>
                <p className="text-sm md:text-base text-[#57564F] leading-relaxed">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export function EducationSection() {
  return (
    <section
      id="education"
      className="py-24 md:py-28 px-6 md:px-12 bg-[#F6F5F0] border-t border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-4 text-left space-y-3"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57564F] block">
              06 / Education
            </span>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-[#141413]">
              Academic{' '}
              <span className="font-serif italic font-normal text-[#4F46E5]">
                Foundation
              </span>
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="lg:col-span-8 border border-[#141413]/12 bg-[#FFFFFF] p-8 md:p-10 text-left space-y-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 border-b border-[#141413]/10 pb-6">
              <div className="space-y-2">
                <h3 className="text-xl md:text-2xl font-semibold tracking-tight text-[#141413]">
                  {educationData.degree}
                </h3>
                <p className="text-sm md:text-base font-medium text-[#57564F]">
                  {educationData.college}
                </p>
                <p className="text-xs font-mono text-[#8A887E]">
                  {educationData.university}
                </p>
              </div>
              <span className="font-mono text-xs text-[#4F46E5] shrink-0">
                {educationData.duration}
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-6">
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A887E] block">
                  Overall CGPA
                </span>
                <span className="text-lg font-semibold text-[#141413] mt-1 block">
                  {educationData.cgpa}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A887E] block">
                  Final Year
                </span>
                <span className="text-lg font-semibold text-[#4F46E5] mt-1 block">
                  {educationData.finalCgpa}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A887E] block">
                  Higher Secondary
                </span>
                <span className="text-sm font-medium text-[#141413] mt-1.5 block">
                  {educationData.hsc}
                </span>
              </div>
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A887E] block">
                  Secondary School
                </span>
                <span className="text-sm font-medium text-[#141413] mt-1.5 block">
                  {educationData.ssc}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export function ContactSection() {
  return (
    <section
      id="contact"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#141413] text-[#F6F5F0]"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-end">
          {/* Left Headline & Primary CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 text-left space-y-6"
          >
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8A887E] block">
              07 / Contact
            </span>
            <h2 className="text-4xl sm:text-5xl md:text-6xl font-semibold tracking-[-0.035em] leading-[1.06]">
              Let&apos;s build something{' '}
              <span className="font-serif italic font-normal text-[#818CF8]">
                impactful.
              </span>
            </h2>
            <p className="text-base md:text-lg text-[#A8A69E] max-w-lg leading-relaxed">
              {profileInfo.contactSubtitle}
            </p>

            <div className="pt-2">
              <a
                href={`mailto:${profileInfo.email}`}
                className="inline-flex items-center gap-2.5 px-7 py-4 rounded-full bg-[#F6F5F0] text-[#141413] text-xs font-semibold tracking-wide hover:bg-[#4F46E5] hover:text-white transition-colors duration-300"
              >
                <Mail className="w-4 h-4" />
                <span>Email Me</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>
          </motion.div>

          {/* Right Direct Channels Ledger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.55, delay: 0.1 }}
            className="lg:col-span-5 border-t border-white/15 divide-y divide-white/15 text-left"
          >
            <a
              href={`mailto:${profileInfo.email}`}
              className="py-5 flex items-center justify-between group"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A887E] block">
                  Email
                </span>
                <span className="text-sm md:text-base font-medium text-[#F6F5F0] group-hover:text-[#818CF8] transition-colors">
                  {profileInfo.email}
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#8A887E] group-hover:text-[#818CF8] transition-colors" />
            </a>

            <a
              href={profileInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              className="py-5 flex items-center justify-between group"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A887E] block">
                  LinkedIn
                </span>
                <span className="text-sm md:text-base font-medium text-[#F6F5F0] group-hover:text-[#818CF8] transition-colors">
                  Rohan Kirdak
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#8A887E] group-hover:text-[#818CF8] transition-colors" />
            </a>

            <a
              href={profileInfo.github}
              target="_blank"
              rel="noreferrer"
              className="py-5 flex items-center justify-between group"
            >
              <div>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-[#8A887E] block">
                  GitHub
                </span>
                <span className="text-sm md:text-base font-medium text-[#F6F5F0] group-hover:text-[#818CF8] transition-colors">
                  github.com/rohan-kirdak
                </span>
              </div>
              <ArrowUpRight className="w-4 h-4 text-[#8A887E] group-hover:text-[#818CF8] transition-colors" />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
