'use client'

import { ReactNode } from 'react'
import Navbar, { Footer, ScrollProgress, BackToTopButton } from './Common'

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-[#F6F5F0] text-[#141413] relative">
      <ScrollProgress />
      <Navbar />
      <main className="relative">
        {children}
      </main>
      <Footer />
      <BackToTopButton />
    </div>
  )
}
