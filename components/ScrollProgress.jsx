'use client'
import { useEffect, useState } from 'react'

export default function ScrollProgress() {
  const [pct, setPct] = useState(0)

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight
      if (total > 0) setPct((window.scrollY / total) * 100)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <div style={{
      position: 'fixed', top: 0, left: 0,
      zIndex: 9999, pointerEvents: 'none',
      height: '2px', width: `${pct}%`,
      background: 'linear-gradient(90deg, #4f46e5, #7c3aed, #ec4899)',
      boxShadow: '0 0 10px rgba(79,70,229,0.6), 0 0 25px rgba(79,70,229,0.3)',
      transition: 'width 0.08s linear',
    }} />
  )
}
