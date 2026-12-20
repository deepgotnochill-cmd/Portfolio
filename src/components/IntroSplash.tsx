'use client'

import { useCallback, useEffect, useState } from 'react'
import './IntroSplash.css'

let hasPlayedIntro = false

const LETTERS = ['D', 'E', 'E', 'P']
const PETALS = [0, 30, 60, 90, 120, 150]

function Wordmark() {
  return (
    <div className="dci-center">
      <div className="dci-aura" aria-hidden="true" />

      <svg
        className="dci-bloom"
        viewBox="-140 -140 280 280"
        aria-hidden="true"
      >
        <circle className="dci-ring dci-ring-outer" r="118" />
        <circle className="dci-ring dci-ring-inner" r="84" />
        <g className="dci-petals">
          {PETALS.map((deg) => (
            <ellipse
              key={deg}
              cx="0"
              cy="0"
              rx="26"
              ry="96"
              transform={`rotate(${deg})`}
              className="dci-petal"
            />
          ))}
        </g>
      </svg>

      <div className="dci-wordmark" aria-label="DEEP">
        {LETTERS.map((char, idx) => (
          <span
            key={idx}
            className="dci-letter"
            style={{ ['--i' as string]: idx }}
          >
            {char}
          </span>
        ))}
      </div>

      <div className="dci-meta">
        <span className="dci-rule" />
        <span className="dci-caption">DEEP DATTA CHAUDHURY</span>
        <span className="dci-rule" />
      </div>
    </div>
  )
}

export default function IntroSplash() {
  const [visible, setVisible] = useState(() => !hasPlayedIntro)
  const [phase, setPhase] = useState<'play' | 'exit'>('play')

  const dismiss = useCallback(() => {
    setPhase((prev) => (prev === 'exit' ? prev : 'exit'))
  }, [])

  useEffect(() => {
    if (!visible) return
    hasPlayedIntro = true

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.documentElement.dataset.introActive = 'true'

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const doneTimer = window.setTimeout(
      () => setVisible(false),
      reduced ? 400 : 3200
    )

    if (reduced) {
      window.setTimeout(() => setPhase('exit'), 50)
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(doneTimer)
      window.removeEventListener('keydown', onKeyDown)
      document.documentElement.style.overflow = prevHtmlOverflow
      document.body.style.overflow = prevBodyOverflow
      delete document.documentElement.dataset.introActive
    }
  }, [visible, dismiss])

  useEffect(() => {
    if (phase !== 'exit') return
    const t = window.setTimeout(() => setVisible(false), 360)
    return () => window.clearTimeout(t)
  }, [phase])

  if (!visible) return null

  return (
    <div
      className={`dci-root ${phase === 'exit' ? 'dci-exiting' : ''}`}
      onClick={dismiss}
      role="presentation"
      aria-hidden="true"
    >
      <div className="dci-half dci-top">
        <div className="dci-stage">
          <Wordmark />
        </div>
      </div>

      <div className="dci-half dci-bottom">
        <div className="dci-stage">
          <Wordmark />
        </div>
      </div>

      {/* Zero-blur multi-layer GPU sword slash aligned identically on every screen */}
      <svg
        className="dci-slash-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line className="dci-slash-halo" x1="0" y1="58" x2="100" y2="42" pathLength="100" />
        <line className="dci-slash-glow" x1="0" y1="58" x2="100" y2="42" pathLength="100" />
        <line className="dci-slash-core" x1="0" y1="58" x2="100" y2="42" pathLength="100" />
      </svg>

      <div className="dci-spark" />
      <span className="dci-skip">TAP TO SKIP</span>
    </div>
  )
}