'use client'
import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight, Command } from 'lucide-react'

export const nav = [
  ['About', '/#about'],
  ['Work', '/#work'],
  ['Journey', '/#journey'],
  ['Now', '/#now'],
  ['Beyond', '/#beyond'],
  ['Contact', '/#contact'],
] as const

export default function Header({ resume, menu }: { resume: () => void; menu: () => void }) {
  const path = usePathname()
  const [section, setSection] = useState('')
  const [hovered, setHovered] = useState<string | null>(null)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    if (path !== '/') return
    const ids = ['about', 'work', 'journey', 'now', 'beyond', 'contact']
    const stops = ids.map((id) => document.getElementById(id))

    function update() {
      const current = stops
        .filter((el) => el && el.getBoundingClientRect().top < innerHeight * 0.42)
        .pop()
      setSection(current?.id || '')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [path])

  const active = path === '/' ? section : 'work'
  const currentPill = hovered ?? active

  /* The leading edge of the pill moves first, so it stretches as it travels */
  const dock = useRef<HTMLElement>(null)
  const [pill, setPill] = useState({ left: 0, right: 0, on: false, forward: true })
  useEffect(() => {
    const place = () => {
      const bar = dock.current
      const link = bar?.querySelector<HTMLElement>(`[data-key="${currentPill}"]`)
      if (!bar || !link || !bar.clientWidth) return setPill((p) => ({ ...p, on: false }))
      const left = link.offsetLeft
      const right = bar.clientWidth - left - link.offsetWidth
      setPill((p) => (p.left === left && p.right === right && p.on ? p : { left, right, on: true, forward: left > p.left }))
    }
    place()
    addEventListener('resize', place)
    return () => removeEventListener('resize', place)
  }, [currentPill])
  const fast = '.26s cubic-bezier(.3,.7,.2,1)'
  const slow = '.52s .07s cubic-bezier(.3,.9,.2,1)'

  return (
    <>
      <motion.div aria-hidden className="scrollLine" style={{ scaleX: scrollYProgress }} />
      <header className="fixed top-3 sm:top-4 left-0 right-0 z-50 mx-auto flex max-w-7xl items-center justify-between gap-2 px-4 sm:px-8 pointer-events-none">
        {/* Left: Contact Me Pill */}
        <Link
          href="/#contact"
          className="pointer-events-auto shrink-0 whitespace-nowrap inline-flex items-center gap-2 rounded-full bg-[#3A6D9C] px-3.5 py-2 sm:px-4 font-mono text-xs tracking-wider text-[#9BB0CB] shadow-lg ring-1 ring-[#9BB0CB]/15 transition hover:bg-[#a8513c] hover:text-white"
        >
          <span>Contact Me</span>
        </Link>

        {/* Center: Floating Gooey Pill Dock (Desktop Only) */}
        <nav
          aria-label="Portfolio"
          ref={dock}
          onMouseLeave={() => setHovered(null)}
          className="desktopNavDock relative pointer-events-auto hidden lg:flex items-center gap-1 rounded-full border border-[#3A6D9C]/20 bg-[#0C1628]/75 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          <span aria-hidden className="navPill absolute top-1.5 bottom-1.5 rounded-full bg-[#3A6D9C]"
            style={{ left: pill.left, right: pill.right, opacity: pill.on ? 1 : 0, transition: `left ${pill.forward ? slow : fast}, right ${pill.forward ? fast : slow}, opacity .2s` }} />
          {nav.map(([label, href]) => {
            const key = label.toLowerCase()
            const isActive = currentPill === key
            return (
              <Link
                key={href}
                href={href}
                data-key={key}
                onMouseEnter={() => setHovered(key)}
                aria-current={active === key ? 'location' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-[#9BB0CB]/75 hover:text-[#9BB0CB]'
                }`}
              >
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Quick Actions (Command Palette + Resume) */}
        <div className="pointer-events-auto shrink-0 flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            onClick={menu}
            aria-label="Open navigation and command palette"
            aria-keyshortcuts="Meta+k Control+k"
            className="whitespace-nowrap inline-flex items-center gap-1 rounded-full border border-[#3A6D9C]/25 bg-[#0C1628]/75 px-3 py-2 font-mono text-xs text-[#9BB0CB] backdrop-blur-md transition hover:border-[#3A6D9C] hover:text-white cursor-pointer"
          >
            <Command size={14} />
            <span>K</span>
          </button>
          <button
            type="button"
            onClick={resume}
            className="whitespace-nowrap inline-flex items-center gap-1 rounded-full border border-[#3A6D9C]/25 bg-[#0C1628]/75 px-3.5 py-2 font-mono text-xs text-[#9BB0CB] backdrop-blur-md transition hover:border-[#3A6D9C] hover:text-white cursor-pointer"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </header>
    </>
  )
}