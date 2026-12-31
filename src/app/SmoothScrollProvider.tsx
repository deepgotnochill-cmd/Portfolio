'use client'
import { useEffect, useRef, type ReactNode } from 'react'
import { usePathname } from 'next/navigation'
import Lenis from 'lenis'

export default function SmoothScrollProvider({ children }: { children?: ReactNode }) {
  const pathname = usePathname()
  const lenisRef = useRef<Lenis | null>(null)

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    let lenis: Lenis | null = null

    const init = () => {
      if (lenis) {
        lenis.destroy()
        lenis = null
        lenisRef.current = null
      }
      if (mq.matches) return

      lenis = new Lenis({
        lerp: 0.085,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        syncTouch: false,
        touchMultiplier: 1,
        autoRaf: true,
      })
      lenisRef.current = lenis
    }

    init()
    mq.addEventListener('change', init)

    const onAnchorClick = (event: MouseEvent) => {
      if (
        !lenis ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return
      }
      const anchor = (event.target as HTMLElement | null)?.closest<HTMLAnchorElement>('a[href]')
      if (!anchor) return

      const rawHref = anchor.getAttribute('href') ?? ''
      let hash = ''
      if (rawHref.startsWith('#') && rawHref.length > 1) {
        hash = rawHref
      } else if (rawHref.startsWith('/#') && window.location.pathname === '/') {
        hash = rawHref.slice(1)
      } else {
        return
      }

      const target = document.querySelector<HTMLElement>(hash)
      if (!target) return

      event.preventDefault()
      lenis.scrollTo(target, { offset: -88, duration: 1.05 })
      window.history.replaceState(null, '', hash)
    }

    const observer = new MutationObserver(() => {
      if (!lenis) return
      const anyOpen = !!document.querySelector('dialog[open]')
      if (anyOpen) lenis.stop()
      else lenis.start()
    })
    observer.observe(document.body, { attributes: true, subtree: true, attributeFilter: ['open'] })

    document.addEventListener('click', onAnchorClick)

    return () => {
      mq.removeEventListener('change', init)
      document.removeEventListener('click', onAnchorClick)
      observer.disconnect()
      lenis?.destroy()
      lenisRef.current = null
    }
  }, [])

  useEffect(() => {
    if (window.location.hash) return
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    }
  }, [pathname])

  return <>{children ?? null}</>
}