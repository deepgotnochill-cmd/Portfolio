'use client'
import { useEffect, type ReactNode } from 'react'
import Lenis from 'lenis'

export default function SmoothScrollProvider({ children }: { children?: ReactNode }) {
  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null

    const init = () => {
      if (lenis) {
        lenis.destroy()
        lenis = null
      }
      if (mq.matches) return

      lenis = new Lenis({
        lerp: 0.085,
        autoRaf: true,
        anchors: { offset: -88 },
        prevent: (node: HTMLElement) =>
          !!node.closest('dialog[open], [data-lenis-prevent], .caseDrawer, .jukebox'),
      })
    }

    init()
    mq.addEventListener('change', init)

    return () => {
      mq.removeEventListener('change', init)
      lenis?.destroy()
    }
  }, [])

  return <>{children ?? null}</>
}