'use client'
import { useEffect, useRef } from 'react'
import { useIsMobile } from '@/hooks/useIsMobile'

export default function MouseSpotlight() {
  const ref = useRef(null)
  const isMobile = useIsMobile()
  const target = useRef({ x: -1000, y: -1000 })
  const current = useRef({ x: -1000, y: -1000 })
  const raf = useRef(null)

  useEffect(() => {
    if (isMobile) return
    const el = ref.current
    if (!el) return

    const onMove = (e) => {
      target.current = { x: e.clientX, y: e.clientY }
    }

    const lerp = (a, b, t) => a + (b - a) * t

    const tick = () => {
      current.current.x = lerp(current.current.x, target.current.x, 0.07)
      current.current.y = lerp(current.current.y, target.current.y, 0.07)
      const { x, y } = current.current
      el.style.background = [
        `radial-gradient(700px circle at ${x}px ${y}px,`,
        `  rgba(0,245,255,0.09) 0%,`,
        `  rgba(124,58,237,0.045) 35%,`,
        `  transparent 65%)`,
      ].join('')
      raf.current = requestAnimationFrame(tick)
    }

    window.addEventListener('mousemove', onMove, { passive: true })
    raf.current = requestAnimationFrame(tick)

    return () => {
      window.removeEventListener('mousemove', onMove)
      cancelAnimationFrame(raf.current)
    }
  }, [isMobile])

  return isMobile ? null : (
    <div ref={ref} style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 3 }} />
  )
}
