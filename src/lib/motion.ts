export const EDITORIAL_EASE = [0.22, 1, 0.36, 1] as const

export const CURTAIN_EASE = [0.76, 0, 0.24, 1] as const

export const DAMPED_SPRING = {
  type: 'spring' as const,
  stiffness: 320,
  damping: 32,
  mass: 0.9,
}

export const VIEWPORT_ONCE = {
  once: true,
  amount: 0.15,
} as const
