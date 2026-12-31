import type { SpringOptions, Transition, Variants } from 'framer-motion'

export const EASE = {
  outExpo: [0.22, 1, 0.36, 1] as const,
  wipe: [0.76, 0, 0.24, 1] as const,
  soft: [0.25, 0.1, 0.25, 1] as const,
} as const

export const SPRING = {
  pill: { type: 'spring' as const, stiffness: 380, damping: 32, mass: 0.8 } satisfies Transition,
  snappy: { type: 'spring' as const, stiffness: 460, damping: 30, mass: 0.7 } satisfies Transition,
  sheet: { type: 'spring' as const, stiffness: 320, damping: 34, mass: 0.9 } satisfies Transition,
  cursor: { stiffness: 520, damping: 38, mass: 0.45 } satisfies SpringOptions,
  progress: { stiffness: 260, damping: 34, restDelta: 0.001 } satisfies SpringOptions,
} as const

export const VIEWPORT = {
  once: true,
  amount: 'some' as const,
  margin: '0px 0px -64px 0px',
} as const

export const lineReveal: Variants = {
  hidden: { y: '108%', opacity: 0.01 },
  visible: (delay: number = 0) => ({
    y: '0%',
    opacity: 1,
    transition: { duration: 0.78, delay, ease: EASE.outExpo },
  }),
}

export const fadeUp: Variants = {
  hidden: { y: 24, opacity: 0 },
  visible: (delay: number = 0) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.68, delay, ease: EASE.outExpo },
  }),
}

export const stagger = (step = 0.07, initial = 0): Variants => ({
  hidden: {},
  visible: {
    transition: {
      staggerChildren: step,
      delayChildren: initial,
    },
  },
})

export const curtainReveal: Variants = {
  hidden: { clipPath: 'inset(100% 0% 0% 0%)', opacity: 0.6 },
  visible: (delay: number = 0) => ({
    clipPath: 'inset(0% 0% 0% 0%)',
    opacity: 1,
    transition: { duration: 0.9, delay, ease: EASE.wipe },
  }),
}