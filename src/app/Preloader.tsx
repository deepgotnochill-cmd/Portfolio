'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const LETTERS = ['D', 'E', 'E', 'P']
const SEEN_KEY = 'deep-preloader-seen'

export default function Preloader() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let seen = false
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1'
    } catch {
      seen = false
    }

    if (reduced || seen) return

    try {
      sessionStorage.setItem(SEEN_KEY, '1')
    } catch {
      // Ignore storage errors in restricted contexts
    }

    setVisible(true)
    const timer = setTimeout(() => setVisible(false), 1100)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          onClick={() => setVisible(false)}
          initial={{ y: '0%' }}
          exit={{
            y: '-100%',
            transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#003135] px-6 select-none cursor-pointer will-change-transform"
        >
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,164,175,0.12)_0%,transparent_60%)]" />

          <div className="relative flex items-baseline overflow-hidden py-2">
            {LETTERS.map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: '115%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.5,
                  delay: i * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-bold tracking-[-0.03em] text-[#AFDDE5] will-change-transform"
                style={{ fontSize: 'clamp(4.25rem, 15vw, 10.5rem)', lineHeight: 0.92 }}
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.28, type: 'spring', stiffness: 420, damping: 22 }}
              className="ml-1.5 inline-block h-3.5 w-3.5 sm:h-5 sm:w-5 rounded-full bg-[#964734] will-change-transform"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.75, y: 0 }}
            transition={{ delay: 0.24, duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 font-mono text-[11px] tracking-[0.28em] uppercase text-[#AFDDE5]"
          >
            DEEP DATTA CHAUDHURY
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}