'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'
import NextImage from 'next/image'
import { projects as staticProjects, skills as staticSkills, ProjectItem } from '@/data/portfolio'
import { ArrowUpRight, Github } from 'lucide-react'

export function SkillsSection() {
  const categories = ['All', ...Object.keys(staticSkills)]
  const [activeCategory, setActiveCategory] = useState<string>('All')

  const displayedSkills =
    activeCategory === 'All'
      ? Object.entries(staticSkills).flatMap(([category, items]) =>
          items.map((name) => ({ name, category }))
        )
      : (staticSkills[activeCategory] || []).map((name) => ({
          name,
          category: activeCategory,
        }))

  return (
    <section
      id="skills"
      className="py-24 md:py-32 px-6 md:px-12 bg-[#EDEBE4] border-t border-[#141413]/10"
    >
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="grid lg:grid-cols-12 gap-8 items-end mb-12"
        >
          <div className="lg:col-span-7 text-left space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57564F]">
              02 / Technical Stack
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#141413]">
              Systems &amp;{' '}
              <span className="font-serif italic font-normal text-[#4F46E5]">
                Capabilities
              </span>
            </h2>
          </div>
          <p className="lg:col-span-5 text-sm md:text-base text-[#57564F] leading-relaxed text-left lg:text-right">
            Technologies and core computer science foundations I use to architect full-stack and AI-driven products.
          </p>
        </motion.div>

        {/* Minimal Category Filter Bar */}
        <div className="flex flex-wrap gap-2 mb-10 pb-6 border-b border-[#141413]/10">
          {categories.map((category) => {
            const active = activeCategory === category
            return (
              <button
                type="button"
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative px-4 py-2 text-xs font-mono uppercase tracking-[0.1em] transition-colors cursor-pointer rounded-full ${
                  active
                    ? 'text-[#F6F5F0]'
                    : 'text-[#57564F] hover:text-[#141413] hover:bg-[#141413]/5'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="activeSkillCategory"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-[#141413] rounded-full z-0"
                  />
                )}
                <span className="relative z-10">{category}</span>
              </button>
            )
          })}
        </div>

        {/* Swiss Architectural Capability Matrix */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 border-t border-l border-[#141413]/12 bg-[#F6F5F0]"
        >
          {displayedSkills.map((item, idx) => (
            <div
              key={`${item.category}-${item.name}`}
              className="group p-5 md:p-6 border-r border-b border-[#141413]/12 flex flex-col justify-between gap-4 hover:bg-[#FFFFFF] transition-colors duration-200 text-left"
            >
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] text-[#8A887E]">
                  {idx + 1 < 10 ? `0${idx + 1}` : `${idx + 1}`}
                </span>
                <span className="w-1.5 h-1.5 rounded-full bg-[#141413]/15 group-hover:bg-[#4F46E5] transition-colors" />
              </div>

              <div>
                <h3 className="text-sm md:text-base font-medium text-[#141413] tracking-tight">
                  {item.name}
                </h3>
                <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-[#8A887E] mt-1">
                  {item.category}
                </p>
              </div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

function FeaturedProjectRow({
  project,
  index,
}: {
  project: ProjectItem
  index: number
}) {
  const numVal = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`
  const projectUrl = project.live || project.github

  return (
    <motion.article
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
      className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 lg:gap-12 items-center py-12 md:py-16 border-t border-[#141413]/12"
    >
      {/* Large Media Preview Area (Always Left on Desktop) */}
      <div className="lg:col-span-7">
        {projectUrl ? (
          <a
            href={projectUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
            data-cursor="view"
            className="block relative aspect-video w-full bg-[#EDEBE4] border border-[#141413]/12 p-3 sm:p-4 overflow-hidden group"
          >
            <div className="relative w-full h-full">
              <NextImage
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </a>
        ) : (
          <div
            data-cursor="view"
            className="relative aspect-video w-full bg-[#EDEBE4] border border-[#141413]/12 p-3 sm:p-4 overflow-hidden group"
          >
            <div className="relative w-full h-full">
              <NextImage
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              />
            </div>
          </div>
        )}
      </div>

      {/* Editorial Narrative & Actions (Always Right on Desktop) */}
      <div className="lg:col-span-5 space-y-5 text-left">
        <div className="flex items-center justify-between border-b border-[#141413]/10 pb-3">
          <span className="font-mono text-xs text-[#4F46E5] font-medium">
            {numVal} / FEATURED
          </span>
          <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#57564F]">
            {project.subtitle}
          </span>
        </div>

        <h3 className="text-3xl md:text-4xl font-semibold tracking-[-0.025em] text-[#141413]">
          {project.title}
        </h3>

        <p className="text-sm md:text-base text-[#57564F] leading-relaxed">
          {project.description}
        </p>

        {/* Key Features */}
        <ul className="space-y-2 pt-1">
          {project.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-xs md:text-sm text-[#141413]">
              <span className="font-mono text-[#4F46E5] mt-0.5">—</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        {/* Scannable Technology Stack */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.slice(0, 6).map((tech) => (
            <span
              key={tech}
              className="px-2.5 py-1 bg-[#EDEBE4]/75 border border-[#141413]/10 font-mono text-[11px] text-[#141413]"
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Aligned Actions */}
        {(project.live || project.github) && (
          <div className="flex flex-wrap items-center gap-3 pt-2">
            {project.live && (
              <a
                href={project.live}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#141413] text-[#F6F5F0] text-xs font-medium hover:bg-[#4F46E5] transition-colors"
              >
                <span>Live Demo</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-[#141413]/20 text-[#141413] text-xs font-medium hover:border-[#141413] hover:bg-[#EDEBE4] transition-colors"
              >
                <Github className="w-3.5 h-3.5" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        )}
      </div>
    </motion.article>
  )
}

function VisualGalleryCard({ project, index }: { project: ProjectItem; index: number }) {
  const numVal = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`
  const projectUrl = project.live || project.github

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45, delay: (index % 3) * 0.08 }}
      className="flex flex-col justify-between border border-[#141413]/12 bg-[#FFFFFF] group text-left"
    >
      <div>
        {projectUrl ? (
          <a
            href={projectUrl}
            target="_blank"
            rel="noreferrer"
            aria-label={`Open ${project.title}`}
            data-cursor="view"
            className="block relative aspect-video w-full bg-[#EDEBE4] border-b border-[#141413]/10 p-2.5 overflow-hidden"
          >
            <div className="relative w-full h-full">
              <NextImage
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </a>
        ) : (
          <div
            data-cursor="view"
            className="relative aspect-video w-full bg-[#EDEBE4] border-b border-[#141413]/10 p-2.5 overflow-hidden"
          >
            <div className="relative w-full h-full">
              <NextImage
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </div>
          </div>
        )}

        <div className="p-6 space-y-3">
          <div className="flex items-center justify-between text-[11px] font-mono text-[#8A887E]">
            <span>{numVal}</span>
            <span className="uppercase tracking-wider">{project.subtitle}</span>
          </div>

          <h3 className="text-xl font-semibold tracking-tight text-[#141413]">
            {project.title}
          </h3>

          <p className="text-sm text-[#57564F] leading-relaxed">
            {project.description}
          </p>

          <p className="font-mono text-[11px] text-[#57564F] pt-2 border-t border-[#141413]/10">
            {project.tech.slice(0, 4).join(' · ')}
          </p>
        </div>
      </div>

      {(project.live || project.github) && (
        <div className="px-6 pb-6 flex items-center gap-4 text-xs font-medium">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#141413] hover:text-[#4F46E5] transition-colors"
            >
              <span>Live Demo</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
          {project.github && (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1 text-[#57564F] hover:text-[#141413] transition-colors"
            >
              <span>GitHub</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </a>
          )}
        </div>
      )}
    </motion.article>
  )
}

function EngineeringDossierCard({ project, index }: { project: ProjectItem; index: number }) {
  const numVal = index + 1 < 10 ? `0${index + 1}` : `${index + 1}`

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.45 }}
      className="p-8 border border-[#141413]/12 bg-[#EDEBE4]/65 hover:bg-[#EDEBE4] transition-colors flex flex-col justify-between gap-6 text-left"
    >
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-[#141413]/10 pb-3 font-mono text-[11px] text-[#57564F]">
          <span className="text-[#4F46E5]">{numVal} / SYSTEM</span>
          <span className="uppercase tracking-wider">{project.subtitle}</span>
        </div>

        <h3 className="text-2xl font-semibold tracking-tight text-[#141413]">
          {project.title}
        </h3>

        <p className="text-sm text-[#57564F] leading-relaxed">
          {project.description}
        </p>

        <ul className="space-y-1.5 pt-2">
          {project.features.map((feature, idx) => (
            <li key={idx} className="flex items-start gap-2 text-xs text-[#141413]">
              <span className="font-mono text-[#4F46E5]">—</span>
              <span>{feature}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-[#141413]/10 flex flex-wrap items-center justify-between gap-4">
        <span className="font-mono text-[11px] text-[#57564F]">
          {project.tech.join(' · ')}
        </span>

        {project.github && (
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141413] hover:text-[#4F46E5] transition-colors"
          >
            <Github className="w-3.5 h-3.5" />
            <span>GitHub</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>
        )}
      </div>
    </motion.article>
  )
}

export function ProjectsSection() {
  const featuredProjects = staticProjects.filter((p) => p.featured)
  const visualOtherProjects = staticProjects.filter((p) => !p.featured && Boolean(p.image))
  const technicalOtherProjects = staticProjects.filter((p) => !p.featured && !p.image)

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12 bg-[#F6F5F0] border-t border-[#141413]/10">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.5 }}
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12"
        >
          <div className="text-left space-y-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#57564F]">
              04 / Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] text-[#141413]">
              Engineered{' '}
              <span className="font-serif italic font-normal text-[#4F46E5]">
                Products
              </span>
            </h2>
          </div>

          <span className="font-mono text-xs uppercase tracking-[0.14em] text-[#57564F]">
            0{staticProjects.length} Shipped Systems
          </span>
        </motion.div>

        {/* Featured Editorial Showcases */}
        <div>
          {featuredProjects.map((project, idx) => (
            <FeaturedProjectRow
              key={project.id}
              project={project}
              index={idx}
            />
          ))}
        </div>

        {/* Visual Gallery Projects */}
        {visualOtherProjects.length > 0 && (
          <div className="pt-12 border-t border-[#141413]/12 space-y-8">
            <div className="flex items-center justify-between">
              <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#57564F]">
                More Web Applications
              </h3>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {visualOtherProjects.map((project, idx) => (
                <VisualGalleryCard
                  key={project.id}
                  project={project}
                  index={featuredProjects.length + idx}
                />
              ))}
            </div>
          </div>
        )}

        {/* ML & Mobile Engineering Systems */}
        {technicalOtherProjects.length > 0 && (
          <div className="pt-12 mt-12 border-t border-[#141413]/12 space-y-8">
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-[#57564F] text-left">
              AI / ML &amp; Mobile Systems
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {technicalOtherProjects.map((project, idx) => (
                <EngineeringDossierCard
                  key={project.id}
                  project={project}
                  index={featuredProjects.length + visualOtherProjects.length + idx}
                />
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
