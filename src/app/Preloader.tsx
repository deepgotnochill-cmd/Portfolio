'use client'
import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

export default function Preloader() {
  const [visible, setVisible] = useState(true)
  const pctRef = useRef<HTMLSpanElement>(null)
  const barRef = useRef<HTMLDivElement>(null)
  const trainRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const duration = 1650
    const start = performance.now()
    let raf = 0

    const tick = (now: number) => {
      const elapsed = now - start
      const raw = Math.min(1, elapsed / duration)
      // Smooth cubic ease-out
      const eased = 1 - Math.pow(1 - raw, 3)
      const pct = Math.round(eased * 100)

      if (pctRef.current) pctRef.current.textContent = `${pct} %`
      if (barRef.current) barRef.current.style.transform = `scaleX(${eased})`
      if (trainRef.current) {
        trainRef.current.style.transform = `translate3d(${eased * 100}%, 0, 0)`
      }

      if (raw < 1) {
        raf = requestAnimationFrame(tick)
      } else {
        setTimeout(() => setVisible(false), 180)
      }
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ opacity: 1, scale: 1 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#003135] px-6 select-none will-change-transform"
        >
          {/* SVG Brush / Stroke-Draw "DEEP" Wordmark */}
          <svg
            viewBox="0 0 420 110"
            className="w-64 sm:w-80 overflow-visible"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* D */}
            <motion.path
              d="M28 90 V20 H56 C82 20 92 36 92 55 C92 74 82 90 56 90 H28 Z"
              stroke="#AFDDE5"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* E */}
            <motion.path
              d="M174 20 H124 V90 H174 M124 55 H164"
              stroke="#AFDDE5"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* E */}
            <motion.path
              d="M262 20 H212 V90 H262 M212 55 H252"
              stroke="#AFDDE5"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* P */}
            <motion.path
              d="M300 90 V20 H336 C356 20 366 30 366 44 C366 58 356 66 336 66 H300"
              stroke="#964734"
              strokeWidth="7"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0, opacity: 0.3 }}
              animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 0.9, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
            />
            {/* Terracotta Dot */}
            <motion.circle
              cx="388"
              cy="84"
              r="5"
              fill="#964734"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.05, type: 'spring', stiffness: 420, damping: 20 }}
            />
          </svg>

          {/* 0% -> 100% Counter + Express Train Rail */}
          <div className="mt-10 flex w-60 sm:w-72 flex-col items-center">
            <span
              ref={pctRef}
              className="mb-3 font-mono text-sm tracking-[0.18em] text-[#AFDDE5]"
            >
              0 %
            </span>

            <div className="relative h-5 w-full overflow-hidden">
              {/* Express Train gliding at 60fps via translate3d */}
              <div
                ref={trainRef}
                className="absolute bottom-[3px] -left-14 w-full will-change-transform"
                style={{ transform: 'translate3d(0%, 0, 0)' }}
              >
                <svg width="56" height="12" viewBox="0 0 84 16" fill="none">
                  <rect x="0" y="4" width="22" height="9" rx="2" fill="#024950" stroke="#0FA4AF" strokeWidth="1" />
                  <rect x="25" y="4" width="24" height="9" rx="2" fill="#024950" stroke="#0FA4AF" strokeWidth="1" />
                  <path d="M52 4H72C76.5 4 81 8 83 13H52V4Z" fill="#964734" />
                  <circle cx="80" cy="10" r="1.5" fill="#AFDDE5" />
                </svg>
              </div>

              {/* Base rail */}
              <div className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-[#024950]" />
              {/* GPU scaleX progress fill */}
              <div
                ref={barRef}
                className="absolute bottom-0 left-0 right-0 h-[1.5px] origin-left bg-[#AFDDE5] will-change-transform"
                style={{ transform: 'scaleX(0)' }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
