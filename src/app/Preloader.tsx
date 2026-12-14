'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const LETTERS = ['D', 'E', 'E', 'P']

export default function Preloader() {
  const [visible, setVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 1450)
    return () => clearTimeout(timer)
  }, [])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          aria-hidden="true"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#003135] px-6 select-none"
        >
          {/* Ambient radial glow */}
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(15,164,175,0.14)_0%,transparent_60%)]" />

          {/* Staggered DEEP Wordmark */}
          <div className="relative flex items-baseline overflow-hidden">
            {LETTERS.map((char, i) => (
              <motion.span
                key={i}
                initial={{ y: '110%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.55,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="font-serif text-6xl sm:text-8xl tracking-[0.14em] text-[#AFDDE5]"
              >
                {char}
              </motion.span>
            ))}
            <motion.span
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.42, type: 'spring', stiffness: 420, damping: 20 }}
              className="ml-1 inline-block h-3 w-3 sm:h-4 sm:w-4 rounded-full bg-[#964734]"
            />
          </div>

          {/* Sweep bar */}
          <div className="relative mt-6 h-[2px] w-44 sm:w-56 overflow-hidden rounded-full bg-[#024950]">
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: '0%' }}
              transition={{ duration: 1.15, ease: [0.65, 0, 0.35, 1] }}
              className="h-full w-full bg-gradient-to-r from-[#964734] via-[#0FA4AF] to-[#AFDDE5]"
            />
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.7 }}
            transition={{ delay: 0.35, duration: 0.4 }}
            className="mt-4 font-mono text-[10px] tracking-[0.3em] uppercase text-[#AFDDE5]"
          >
            AI · ELECTRONICS · SYSTEMS
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
