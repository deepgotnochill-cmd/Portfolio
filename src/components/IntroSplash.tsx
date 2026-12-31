'use client'

import { useCallback, useEffect, useState } from 'react'
import './IntroSplash.css'

let hasPlayedIntro = false

const LETTERS = ['D', 'E', 'E', 'P']
const OUTER_ANGLES = [0, 45, 90, 135, 180, 225, 270, 315]
const INNER_ANGLES = [22.5, 67.5, 112.5, 157.5, 202.5, 247.5, 292.5, 337.5]
const CARDINALS = [0, 90, 180, 270]

const WISPS = [
  { left: '8%',  delay: '0.05s', dur: '1.9s', w: 3,  h: 130, op: 0.45 },
  { left: '16%', delay: '0.28s', dur: '2.1s', w: 2,  h: 95,  op: 0.38 },
  { left: '25%', delay: '0.12s', dur: '1.7s', w: 4,  h: 155, op: 0.55 },
  { left: '34%', delay: '0.35s', dur: '2.0s', w: 2,  h: 110, op: 0.4  },
  { left: '43%', delay: '0.18s', dur: '1.8s', w: 3,  h: 145, op: 0.52 },
  { left: '52%', delay: '0.08s', dur: '1.65s', w: 5, h: 170, op: 0.6  },
  { left: '61%', delay: '0.30s', dur: '1.95s', w: 2, h: 105, op: 0.42 },
  { left: '69%', delay: '0.15s', dur: '1.85s', w: 4, h: 150, op: 0.52 },
  { left: '77%', delay: '0.38s', dur: '2.05s', w: 2, h: 100, op: 0.38 },
  { left: '85%', delay: '0.22s', dur: '1.75s', w: 3, h: 138, op: 0.48 },
  { left: '92%', delay: '0.10s', dur: '1.9s', w: 2,  h: 112, op: 0.4  },
]

const EMBERS = [
  { left: '20%', top: '54.8%', dx: '-34px', dy: '-46px', delay: '1.86s', s: 4 },
  { left: '31%', top: '53.0%', dx: '26px',  dy: '-58px', delay: '1.88s', s: 3 },
  { left: '41%', top: '51.4%', dx: '-22px', dy: '52px',  delay: '1.90s', s: 5 },
  { left: '49%', top: '50.1%', dx: '38px',  dy: '-64px', delay: '1.91s', s: 4 },
  { left: '56%', top: '49.0%', dx: '-30px', dy: '-48px', delay: '1.93s', s: 3 },
  { left: '64%', top: '47.7%', dx: '28px',  dy: '48px',  delay: '1.94s', s: 5 },
  { left: '73%', top: '46.3%', dx: '42px',  dy: '-42px', delay: '1.96s', s: 3 },
  { left: '82%', top: '44.8%', dx: '30px',  dy: '44px',  delay: '1.98s', s: 4 },
]

function Wordmark() {
  return (
    <div className="dci-center">
      <div className="dci-aura" aria-hidden="true" />

      {/* Rising Solo-Leveling shadow-soul extraction wisps */}
      <div className="dci-wisps" aria-hidden="true">
        {WISPS.map((w, i) => (
          <span
            key={i}
            className="dci-wisp"
            style={{
              left: w.left,
              width: `${w.w}px`,
              height: `${w.h}px`,
              ['--d' as string]: w.delay,
              ['--t' as string]: w.dur,
              ['--o' as string]: w.op,
            }}
          />
        ))}
      </div>

      {/* Uncroppable vmin-locked Monarch 8-petal sigil */}
      <div className="dci-bloom-wrap" aria-hidden="true">
        <svg
          className="dci-bloom"
          viewBox="-160 -160 320 320"
          preserveAspectRatio="xMidYMid meet"
        >
          <circle className="dci-ring-ticks" r="134" />
          <circle className="dci-ring-outer" r="120" />
          <circle className="dci-ring-mid" r="90" />
          <circle className="dci-ring-core" r="44" />

          {CARDINALS.map((deg) => (
            <polygon
              key={deg}
              points="0,-139 3.5,-134 0,-129 -3.5,-134"
              transform={`rotate(${deg})`}
              className="dci-diamond"
            />
          ))}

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
    try { if (sessionStorage.getItem('intro')) { setVisible(false); return }; sessionStorage.setItem('intro', '1') } catch {}

    const prevHtmlOverflow = document.documentElement.style.overflow
    const prevBodyOverflow = document.body.style.overflow
    document.documentElement.style.overflow = 'hidden'
    document.body.style.overflow = 'hidden'
    document.documentElement.dataset.introActive = 'true'

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const doneTimer = window.setTimeout(
      () => setVisible(false),
      reduced ? 200 : 650
    )

    const exitTimer = window.setTimeout(() => setPhase('exit'), reduced ? 0 : 280)

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') {
        dismiss()
      }
    }
    window.addEventListener('keydown', onKeyDown)

    return () => {
      window.clearTimeout(doneTimer)
      window.clearTimeout(exitTimer)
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
      {/* Glowing cyan void revealed inside the split gap during hit-stop */}
      <div className="dci-seam-bg" aria-hidden="true" />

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

      {/* Real tapered katana/dagger slash crescent locked to (0,58) -> (100,42) */}
      <svg
        className="dci-slash-svg"
        viewBox="0 0 100 100"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <path
          className="dci-blade-shadow"
          d="M 0 58 Q 50 47.2 100 42 Q 50 52.8 0 58 Z"
        />
        <path
          className="dci-blade-cyan"
          d="M 0 58 Q 50 48.6 100 42 Q 50 51.4 0 58 Z"
        />
        <path
          className="dci-blade-core"
          d="M 0 58 Q 50 49.45 100 42 Q 50 50.55 0 58 Z"
        />
      </svg>

      {/* Ignition glint + center cross-flare + burning seam embers */}
      <div className="dci-spark" />
      <div className="dci-flare" />
      {EMBERS.map((e, i) => (
        <span
          key={i}
          className="dci-ember"
          style={{
            left: e.left,
            top: e.top,
            width: `${e.s}px`,
            height: `${e.s}px`,
            ['--dx' as string]: e.dx,
            ['--dy' as string]: e.dy,
            ['--ed' as string]: e.delay,
          }}
        />
      ))}

      <span className="dci-skip">TAP TO SKIP</span>
    </div>
  )
}