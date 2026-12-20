'use client'

import { useCallback, useEffect, useState } from 'react'
import './IntroSplash.css'

let hasPlayedIntro = false

const LETTERS = ['D', 'E', 'E', 'P']
const OUTER_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]
const INNER_ANGLES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]
const CARDINALS = [0, 90, 180, 270]

function Wordmark() {
  return (
    <div className="dci-center">
      <div className="dci-aura" aria-hidden="true" />

      <div className="dci-bloom-wrap" aria-hidden="true">
        <svg
          className="dci-bloom"
          viewBox="-160 -160 320 320"
          preserveAspectRatio="xMidYMid meet"
        >
          {/* Outer precision compass dial */}
          <circle className="dci-ring-ticks" r="134" />
          <circle className="dci-ring-outer" r="120" />
          <circle className="dci-ring-mid" r="90" />
          <circle className="dci-ring-core" r="44" />

          {/* Cardinal diamond accents */}
          {CARDINALS.map((deg) => (
            <polygon
              key={deg}
              points="0,-139 3.5,-134 0,-129 -3.5,-134"
              transform={`rotate(${deg})`}
              className="dci-diamond"
            />
          ))}

          {/* Outer sculpted 8-petal lotus layer */}
          <g className="dci-lotus-outer">
            {OUTER_ANGLES.map((deg) => (
              <path
                key={deg}
                d="M 0 -108 C 24 -76 24 -32 0 0 C -24 -32 -24 -76 0 -108 Z"
                transform={`rotate(${deg})`}
                className="dci-petal-outer"
              />
            ))}
          </g>

          {/* Counter-rotating delicate inner lotus layer */}
          <g className="dci-lotus-inner">
            {INNER_ANGLES.map((deg) => (
              <path
                key={deg}
                d="M 0 -76 C 14 -54 14 -24 0 0 C -14 -24 -14 -54 0 -76 Z"
                transform={`rotate(${deg})`}
                className="dci-petal-inner"
              />
            ))}
          </g>

          {/* Subtle center reticle */}
          <line x1="-18" y1="0" x2="18" y2="0" className="dci-axis" />
          <line x1="0" y1="-18" x2="0" y2="18" className="dci-axis" />
          <circle r="3" className="dci-seed" />
        </svg>
      </div>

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
      reduced ? 400 : 3300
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

      {/* Left ignition spark + center impact cross-flare */}
      <div className="dci-spark" />
      <div className="dci-flare" />

      <span className="dci-skip">TAP TO SKIP</span>
    </div>
  )
}