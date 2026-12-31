'use client'
import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'

export default function SmoothScrollProvider({ children }: { children?: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    const lenis = new Lenis({
      lerp: 0.085,
      autoRaf: true,
      anchors: { offset: -88 },
      prevent: (node: HTMLElement) =>
        Boolean(node.closest('dialog[open], [data-lenis-prevent], .caseDrawer, .jukebox')),
    })

    return () => {
      lenis.destroy()
    }
  }, [])

  return children ? <>{children}</> : null
}
