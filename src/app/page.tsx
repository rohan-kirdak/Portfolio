import Layout from '@/components/Layout'
import HeroSection from '@/sections/HeroSection'
import { ProjectsSection, SkillsSection } from '@/sections/ProjectsSkills'
import {
  AboutSection,
  ExperienceSection,
  EducationSection,
  LeadershipSection,
  ContactSection,
} from '@/sections/ContactAbout'

export const metadata = {
  title: 'Rohan Kirdak - Full Stack Developer | MERN, AI/ML & AWS',
  description:
    'Portfolio of Rohan Kirdak, a Full Stack Developer building scalable, AI-powered web applications with MERN and AWS.',
  keywords: 'Full Stack Developer, MERN, React, Node.js, AI/ML, AWS, Portfolio, Rohan Kirdak',
  openGraph: {
    title: 'Rohan Kirdak - Full Stack Developer | MERN, AI/ML & AWS',
    description:
      'Portfolio of Rohan Kirdak, a Full Stack Developer building scalable, AI-powered web applications with MERN and AWS.',
    type: 'website',
    url: 'https://portfolio-nine-cyan-23.vercel.app',
  },
}

export default function Home() {
  return (
    <Layout>
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <LeadershipSection />
      <EducationSection />
      <ContactSection />
    </Layout>
  )
}
