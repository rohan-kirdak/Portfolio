import type { Metadata } from 'next'
import { Plus_Jakarta_Sans, Instrument_Serif, JetBrains_Mono } from 'next/font/google'
import './globals.css'

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
})

const instrument = Instrument_Serif({
  subsets: ['latin'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-mono',
  display: 'swap',
})

export const metadata: Metadata = {
  title: 'Rohan Kirdak — Full Stack Developer · AI/ML · Cloud & DevOps',
  description:
    'Portfolio of Rohan Kirdak, a Full Stack Developer building scalable web applications and intelligent digital products using modern technologies, AI, and cloud infrastructure.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="en"
      className={`scroll-smooth bg-[#F6F5F0] ${jakarta.variable} ${instrument.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="antialiased bg-[#F6F5F0] text-[#141413] selection:bg-[#4F46E5]/15 selection:text-[#141413]" suppressHydrationWarning>
        {children}
      </body>
    </html>
  )
}
