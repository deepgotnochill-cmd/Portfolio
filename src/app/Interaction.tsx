'use client'

import { type ReactNode } from 'react'
import { motion, useReducedMotion, useSpring } from 'framer-motion'
import { Check, Copy } from 'lucide-react'

const spring = { stiffness: 320, damping: 24, mass: .6 }

export function MagneticButton({ children }: { children: ReactNode }) {
  const reduced = useReducedMotion()
  const x = useSpring(0, spring)
  const y = useSpring(0, spring)
  function reset() {
    x.set(0)
    y.set(0)
  }
  return (
    <motion.span className="magnet" style={reduced ? {} : { x, y }}
      onPointerMove={event => {
        if (reduced || event.pointerType !== 'mouse') return
        const box = event.currentTarget.getBoundingClientRect()
        x.set(Math.max(-6, Math.min(6, (event.clientX - box.left - box.width / 2) * .13)))
        y.set((event.clientY - box.top - box.height / 2) * .16)
      }}
      onPointerLeave={reset} onPointerCancel={reset} onBlur={reset}>
      {children}
    </motion.span>
  )
}

export function CopyMark({ done }: { done: boolean }) {
  return <span className="copyMark" data-done={done} aria-hidden>
    <Copy/><Check/>
  </span>
}
