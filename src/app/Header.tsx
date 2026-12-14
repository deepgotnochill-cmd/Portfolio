'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight, Command, Menu, X } from 'lucide-react'

export const nav = [
  ['About', '/#about'],
  ['Work', '/#work'],
  ['Now', '/#now'],
  ['Beyond', '/#beyond'],
  ['Contact', '/#contact'],
  ['Archive', '/archive'],
] as const

export default function Header({ resume, menu }: { resume: () => void; menu: () => void }) {
  const path = usePathname()
  const [section, setSection] = useState('about')
  const [hovered, setHovered] = useState<string | null>(null)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { scrollYProgress } = useScroll()

  useEffect(() => {
    setMobileOpen(false)
  }, [path])

  useEffect(() => {
    if (!mobileOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [mobileOpen])

  useEffect(() => {
    if (path !== '/') return
    const ids = ['about', 'work', 'now', 'beyond', 'contact', 'archive']
    const stops = ids.map((id) => document.getElementById(id))

    function update() {
      const current = stops
        .filter((el) => el && el.getBoundingClientRect().top < innerHeight * 0.42)
        .pop()
      setSection(current?.id || 'about')
    }

    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [path])

  const active = path === '/' ? section : path === '/archive' ? 'archive' : 'work'
  const currentPill = hovered ?? active

  return (
    <>
      <motion.div aria-hidden className="scrollLine" style={{ scaleX: scrollYProgress }} />
      <header className="fixed top-4 left-0 right-0 z-50 mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-8 pointer-events-none">
        {/* Left: Contact Me Pill */}
        <Link
          href="/#contact"
          className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-[#964734] px-4 py-2 font-mono text-xs tracking-wider text-[#AFDDE5] shadow-lg ring-1 ring-[#AFDDE5]/15 transition hover:bg-[#a8513c] hover:text-white"
        >
          <span>Contact Me</span>
        </Link>

        {/* Center: Floating Gooey Pill Dock (Desktop) */}
        <nav
          aria-label="Portfolio"
          onMouseLeave={() => setHovered(null)}
          className="pointer-events-auto hidden md:flex items-center gap-1 rounded-full border border-[#0FA4AF]/20 bg-[#024950]/75 p-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] backdrop-blur-xl"
        >
          {nav.map(([label, href]) => {
            const key = label.toLowerCase()
            const isActive = currentPill === key
            return (
              <Link
                key={href}
                href={href}
                onMouseEnter={() => setHovered(key)}
                aria-current={active === key ? 'location' : undefined}
                className={`relative rounded-full px-3.5 py-1.5 font-mono text-xs tracking-wide transition-colors ${
                  isActive ? 'text-white' : 'text-[#AFDDE5]/75 hover:text-[#AFDDE5]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-gooey-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="absolute inset-0 -z-10 rounded-full bg-[#964734] shadow-sm"
                  />
                )}
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Quick Actions (Command Palette + Resume + Mobile Menu) */}
        <div className="pointer-events-auto flex items-center gap-2">
          <button
            type="button"
            onClick={menu}
            aria-label="Open command palette"
            aria-keyshortcuts="Meta+k Control+k"
            className="hidden sm:inline-flex items-center gap-1 rounded-full border border-[#0FA4AF]/25 bg-[#024950]/75 px-3 py-2 font-mono text-xs text-[#AFDDE5] backdrop-blur-md transition hover:border-[#0FA4AF] hover:text-white cursor-pointer"
          >
            <Command size={14} />
            <span>K</span>
          </button>
          <button
            type="button"
            onClick={resume}
            className="inline-flex items-center gap-1 rounded-full border border-[#0FA4AF]/25 bg-[#024950]/75 px-3.5 py-2 font-mono text-xs text-[#AFDDE5] backdrop-blur-md transition hover:border-[#0FA4AF] hover:text-white cursor-pointer"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center rounded-full border border-[#0FA4AF]/25 bg-[#024950]/85 p-2 text-[#AFDDE5] backdrop-blur-md transition hover:border-[#0FA4AF] hover:text-white cursor-pointer"
          >
            {mobileOpen ? <X size={16} /> : <Menu size={16} />}
          </button>
        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Mobile portfolio navigation"
          className="md:hidden fixed top-16 left-4 right-4 z-50 flex flex-col gap-1 rounded-2xl border border-[#0FA4AF]/25 bg-[#024950]/95 p-3 shadow-[0_18px_50px_rgba(0,0,0,0.55)] backdrop-blur-xl"
        >
          {nav.map(([label, href]) => {
            const key = label.toLowerCase()
            const isActive = active === key
            return (
              <Link
                key={href}
                href={href}
                onClick={() => setMobileOpen(false)}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-center justify-between rounded-xl px-4 py-2.5 font-mono text-xs tracking-wider transition-colors ${
                  isActive ? 'bg-[#964734] text-white' : 'text-[#AFDDE5] hover:bg-[#003135]/60'
                }`}
              >
                <span>{label}</span>
                <ArrowUpRight size={14} />
              </Link>
            )
          })}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false)
              menu()
            }}
            className="mt-1 flex items-center justify-between rounded-xl border border-[#0FA4AF]/20 bg-[#003135]/60 px-4 py-2.5 font-mono text-xs tracking-wider text-[#AFDDE5] hover:border-[#0FA4AF] hover:text-white"
          >
            <span>Quick Search</span>
            <Command size={14} />
          </button>
        </nav>
      )}
    </>
  )
}
