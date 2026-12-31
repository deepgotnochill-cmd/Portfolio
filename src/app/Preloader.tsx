'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SESSION_KEY = 'ddc_intro_seen_v5'

export default function Preloader() {
  const [visible, setVisible] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const alreadySeen = (() => {
      try {
        return sessionStorage.getItem(SESSION_KEY) === '1'
      } catch {
        return false
      }
    })()

    if (prefersReduced || alreadySeen) {
      setDone(true)
      return
    }

    setVisible(true)
    const timer = window.setTimeout(() => {
      setVisible(false)
      try {
        sessionStorage.setItem(SESSION_KEY, '1')
      } catch {
        // ignore private browsing restrictions
      }
    }, 980)

    return () => window.clearTimeout(timer)
  }, [])

  if (done) return null

  return (
    <AnimatePresence onExitComplete={() => setDone(true)}>
      {visible && (
        <motion.div
          key="ddc-unified-curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.74, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#003135',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            pointerEvents: 'none',
            willChange: 'clip-path',
          }}
        >
          {/* Subtle studio matte halo */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1.04 }}
            exit={{ opacity: 0, scale: 1.18 }}
            transition={{ duration: 0.95, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              width: 'min(62vw, 520px)',
              height: 'min(62vw, 520px)',
              borderRadius: '999px',
              background:
                'radial-gradient(circle, rgba(110,133,166,0.18) 0%, rgba(110,133,166,0.05) 45%, rgba(14,14,17,0) 72%)',
              filter: 'blur(46px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ overflow: 'hidden', padding: '0 10px', position: 'relative' }}>
            <motion.div
              initial={{ y: '108%', opacity: 0.2 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-22%', opacity: 0 }}
              transition={{ duration: 0.58, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.14em',
                color: '#F4FBFC',
                fontWeight: 800,
                fontSize: 'clamp(2.8rem, 9.5vw, 5.4rem)',
                letterSpacing: '-0.045em',
                lineHeight: 1,
                willChange: 'transform, opacity',
              }}
            >
              <span>DEEP</span>
              <span
                style={{
                  width: '0.16em',
                  height: '0.16em',
                  borderRadius: '999px',
                  backgroundColor: '#964734',
                  display: 'inline-block',
                  transform: 'translateY(-0.08em)',
                }}
              />
            </motion.div>
          </div>

          <div
            style={{
              position: 'relative',
              marginTop: '20px',
              width: 'clamp(130px, 28vw, 220px)',
              height: '2px',
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.84, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, #4b5d78, #964734, #AFDDE5)',
                willChange: 'transform',
              }}
            />
          </div>

          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 0.72, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              marginTop: '14px',
              fontSize: '0.7rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#AFDDE5',
            }}
          >
            Electronics · Data Science &amp; AI
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
