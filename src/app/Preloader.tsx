'use client'
import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const SESSION_KEY = 'ddc_intro_seen_v4'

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
        // ignore storage restrictions
      }
    }, 1050)

    return () => window.clearTimeout(timer)
  }, [])

  if (done) return null

  return (
    <AnimatePresence onExitComplete={() => setDone(true)}>
      {visible && (
        <motion.div
          key="ddc-matte-steel-curtain"
          aria-hidden="true"
          initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
          exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
          transition={{ duration: 0.78, ease: [0.76, 0, 0.24, 1] }}
          style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#080a0e',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            overflow: 'hidden',
            pointerEvents: 'none',
            willChange: 'clip-path',
          }}
        >
          {/* Ambient matte steel-blue studio bloom */}
          <motion.div
            initial={{ opacity: 0, scale: 0.78 }}
            animate={{ opacity: 1, scale: 1.06 }}
            exit={{ opacity: 0, scale: 1.22 }}
            transition={{ duration: 1.0, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'absolute',
              width: 'min(64vw, 520px)',
              height: 'min(64vw, 520px)',
              borderRadius: '999px',
              background:
                'radial-gradient(circle, rgba(107,140,174,0.20) 0%, rgba(107,140,174,0.06) 42%, rgba(8,10,14,0) 72%)',
              filter: 'blur(42px)',
              pointerEvents: 'none',
            }}
          />

          <div style={{ overflow: 'hidden', padding: '0 12px', position: 'relative' }}>
            <motion.div
              initial={{ y: '108%', opacity: 0.25 }}
              animate={{ y: '0%', opacity: 1 }}
              exit={{ y: '-24%', opacity: 0 }}
              transition={{ duration: 0.62, ease: [0.22, 1, 0.36, 1] }}
              style={{
                display: 'flex',
                alignItems: 'baseline',
                gap: '0.16em',
                color: '#eef2f6',
                fontWeight: 800,
                fontSize: 'clamp(2.8rem, 9.5vw, 5.6rem)',
                letterSpacing: '-0.05em',
                lineHeight: 1,
                textShadow: '0 0 36px rgba(107, 140, 174, 0.22)',
                willChange: 'transform, opacity',
              }}
            >
              <span>DEEP</span>
              <span
                style={{
                  width: '0.17em',
                  height: '0.17em',
                  borderRadius: '999px',
                  background: '#6b8cae',
                  display: 'inline-block',
                  transform: 'translateY(-0.08em)',
                }}
              />
            </motion.div>
          </div>

          {/* Hairline brushed-steel progress sweep */}
          <div
            style={{
              position: 'relative',
              marginTop: '22px',
              width: 'clamp(140px, 30vw, 230px)',
              height: '2px',
              backgroundColor: 'rgba(200, 214, 229, 0.12)',
              borderRadius: '999px',
              overflow: 'hidden',
            }}
          >
            <motion.div
              initial={{ scaleX: 0, transformOrigin: '0% 50%' }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.88, ease: [0.22, 1, 0.36, 1] }}
              style={{
                width: '100%',
                height: '100%',
                background: 'linear-gradient(90deg, #4b6584, #6b8cae, #c8d6e5)',
                willChange: 'transform',
              }}
            />
          </div>

          <motion.span
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 0.72, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.45, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              marginTop: '14px',
              fontSize: '0.72rem',
              letterSpacing: '0.24em',
              textTransform: 'uppercase',
              color: '#8494a7',
            }}
          >
            Electronics · Data Science &amp; AI
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
