'use client'
import { useEffect, type ReactNode } from 'react'
import './matte-desktop.css'

/* Native scrolling. The only job here: pause animation in anything off screen. */
export default function SmoothScrollProvider({ children }: { children?: ReactNode }) {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => e.target.toggleAttribute('data-off', !e.isIntersecting)), { rootMargin: '120px' })
    const watch = () => document.querySelectorAll('section, footer, .musicBand, .expressLine, .pitch').forEach((n) => io.observe(n))
    watch()
    const late = setTimeout(watch, 1500)
    return () => { clearTimeout(late); io.disconnect() }
  }, [])
  return <>{children}</>
}
