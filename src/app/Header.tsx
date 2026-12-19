'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { motion, useScroll } from 'framer-motion'
import { ArrowUpRight, Command } from 'lucide-react'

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
  const { scrollYProgress } = useScroll()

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
      <header className="masthead">
        {/* Left: Contact Me Pill */}
        <Link
          href="/#contact"
          className="contactPill"
        >
          <span>Contact Me</span>
        </Link>

        {/* Center: Floating Gooey Pill Dock (Desktop Only) */}
        <nav
          aria-label="Portfolio"
          onMouseLeave={() => setHovered(null)}
          className="desktopNavDock"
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
                className={isActive ? 'selected' : undefined}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-gooey-pill"
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                    className="navHighlight"
                  />
                )}
                {label}
              </Link>
            )
          })}
        </nav>

        {/* Right: Quick Actions (Command Palette + Resume) */}
        <div className="quickActions">
          <button
            type="button"
            onClick={menu}
            aria-label="Open navigation and command palette"
            aria-keyshortcuts="Meta+k Control+k"
            className="quickAction"
          >
            <Command size={14} />
            <span>K</span>
          </button>
          <button
            type="button"
            onClick={resume}
            className="quickAction"
          >
            <span>Resume</span>
            <ArrowUpRight size={14} />
          </button>
        </div>
      </header>
    </>
  )
}