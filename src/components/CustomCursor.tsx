'use client'

import { useEffect, useState } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'

type CursorVariant = 'default' | 'pointer' | 'view'

export default function CustomCursor() {
  const [enabled, setEnabled] = useState(false)
  const [visible, setVisible] = useState(false)
  const [pressed, setPressed] = useState(false)
  const [variant, setVariant] = useState<CursorVariant>('default')

  const mouseX = useMotionValue(-100)
  const mouseY = useMotionValue(-100)

  const ringX = useSpring(mouseX, { stiffness: 320, damping: 28, mass: 0.5 })
  const ringY = useSpring(mouseY, { stiffness: 320, damping: 28, mass: 0.5 })

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!finePointer || reducedMotion) return

    setEnabled(true)

    const onMouseMove = (e: MouseEvent) => {
      mouseX.set(e.clientX)
      mouseY.set(e.clientY)
      setVisible(true)

      const target = e.target as HTMLElement | null
      if (!target) return

      if (target.closest('[data-cursor="view"]')) {
        setVariant('view')
      } else if (target.closest('a, button, [role="button"], input, textarea, select')) {
        setVariant('pointer')
      } else {
        setVariant('default')
      }
    }

    const onMouseLeave = () => setVisible(false)
    const onMouseDown = () => setPressed(true)
    const onMouseUp = () => setPressed(false)

    window.addEventListener('mousemove', onMouseMove, { passive: true })
    document.addEventListener('mouseleave', onMouseLeave)
    window.addEventListener('mousedown', onMouseDown)
    window.addEventListener('mouseup', onMouseUp)

    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseleave', onMouseLeave)
      window.removeEventListener('mousedown', onMouseDown)
      window.removeEventListener('mouseup', onMouseUp)
    }
  }, [mouseX, mouseY])

  if (!enabled) return null

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[9998] hidden lg:block"
    >
      {/* Trailing Precision Ring / Contextual Pill */}
      <motion.div
        style={{
          x: ringX,
          y: ringY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible ? 1 : 0,
          width: variant === 'view' ? 74 : variant === 'pointer' ? 44 : 30,
          height: variant === 'view' ? 30 : variant === 'pointer' ? 44 : 30,
          scale: pressed ? 0.85 : 1,
          backgroundColor:
            variant === 'view'
              ? '#141413'
              : variant === 'pointer'
              ? 'rgba(79, 70, 229, 0.08)'
              : 'rgba(20, 20, 19, 0)',
          borderColor:
            variant === 'view'
              ? '#141413'
              : variant === 'pointer'
              ? 'rgba(79, 70, 229, 0.55)'
              : 'rgba(20, 20, 19, 0.28)',
        }}
        transition={{ duration: 0.18, ease: 'easeOut' }}
        className="fixed top-0 left-0 rounded-full border flex items-center justify-center backdrop-blur-[1px]"
      >
        {variant === 'view' && (
          <span className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#F6F5F0] uppercase">
            View ↗
          </span>
        )}
      </motion.div>

      {/* Crisp Center Dot */}
      <motion.div
        style={{
          x: mouseX,
          y: mouseY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          opacity: visible && variant !== 'view' ? 1 : 0,
          scale: pressed ? 0.7 : variant === 'pointer' ? 0.6 : 1,
          backgroundColor: variant === 'pointer' ? '#4F46E5' : '#141413',
        }}
        transition={{ duration: 0.12 }}
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full"
      />
    </div>
  )
}
