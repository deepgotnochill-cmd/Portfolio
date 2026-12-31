'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SESSION_KEY = 'ddc_intro_seen_v2'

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
        // ignore storage errors in private mode
      }
    }, 950)

    return () => window.clearTimeout(timer)
  }, [])

  if (done) return null

  return (
    <AnimatePresence onExitComplete={() => setDone(true)}>
      {visible && (
        <motion.div
          key="ddc-curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#003135',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            pointerEvents: 'none',
            willChange: 'clip-path',
          }}
        >
          <div style={{ overflow: 'hidden', padding: '0 8px' }}>
            <motion.div
              initial={{ y: '105%', opacity: 0.4 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-22%', opacity: 0 }}
              transition={{ duration: 0.56, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.18em',
                color: '#AFDDE5',
                fontWeight: 800,
                fontSize: 'clamp(2.6rem, 9vw, 5.2rem)',
                letterSpacing: '-0.045em',
                lineHeight: 1,
                willChange: 'transform, opacity',
              }}
            >
              <span>DEEP</span>
              <span
                style={{
                  width: '0.2em',
                  height: '0.2em',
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
              marginTop: '20px',
              width: 'clamp(120px, 28vw, 210px)',
              height: '2px',
              backgroundColor: 'rgba(175, 221, 229, 0.16)',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                height: '100%',
                backgroundColor: '#0FA4AF',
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
              marginTop: '14px',
              fontSize: '0.72rem',
              letterSpacing: '0.22em',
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
