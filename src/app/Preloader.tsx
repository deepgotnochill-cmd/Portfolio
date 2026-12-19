'use client'

import { useLayoutEffect, useState } from 'react'

export default function Preloader() {
  const [visible, setVisible] = useState(false)
  useLayoutEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const key = 'deep:intro:v1'
    try {
      if (sessionStorage.getItem(key)) return
    } catch { return }
    setVisible(true)
    // Defer the write so Strict Mode's initial effect replay stays idempotent.
    const mark = window.setTimeout(() => {
      try { sessionStorage.setItem(key, '1') } catch {}
    }, 0)
    const finish = window.setTimeout(() => setVisible(false), 1120)
    return () => {
      clearTimeout(mark)
      clearTimeout(finish)
    }
  }, [])
  if (!visible) return null
  return <div className="introCurtain" aria-hidden>
    <svg viewBox="0 0 124 88" fill="none" strokeWidth="7" strokeLinejoin="round">
      <path stroke="var(--cyan)" d="M6 80V8H27A36 36 0 0 1 27 80Z"/>
      <path stroke="var(--ice)" d="M34 66V22H47A22 22 0 0 1 47 66Z"/>
      <path stroke="var(--ice)" d="M118 19A36 36 0 1 0 118 69"/>
    </svg>
  </div>
}
