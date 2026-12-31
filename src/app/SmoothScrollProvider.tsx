'use client'
import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'

export default function SmoothScrollProvider({ children }: { children?: ReactNode }) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const lenis = prefersReduced
      ? null
      : new Lenis({
          lerp: 0.085,
          autoRaf: true,
          anchors: { offset: -88 },
          prevent: (node: HTMLElement) =>
            Boolean(node.closest('dialog[open], [data-lenis-prevent], .caseDrawer, .jukebox')),
        })

    // Cursor-tracking matte steel glow coordinates on titles & cards
    let rafId = 0
    const onPointerMove = (e: PointerEvent) => {
      if (prefersReduced || e.pointerType === 'touch') return
      const target = (e.target as HTMLElement | null)?.closest(
        'h1, h2, .spotPanel, #contact a, #contact form, .inquiry form'
      ) as HTMLElement | null
      if (!target) return

      const x = e.clientX
      const y = e.clientY
      if (rafId) cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(() => {
        const rect = target.getBoundingClientRect()
        target.style.setProperty('--mx', `${(x - rect.left).toFixed(1)}px`)
        target.style.setProperty('--my', `${(y - rect.top).toFixed(1)}px`)
      })
    }

    window.addEventListener('pointermove', onPointerMove, { passive: true })

    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      if (rafId) cancelAnimationFrame(rafId)
      lenis?.destroy()
    }
  }, [])

  return children ? <>{children}</> : null
}
