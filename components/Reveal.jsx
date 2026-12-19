'use client'
import { useEffect, useRef, useState } from 'react'

/**
 * Scroll-reveal wrapper. Fades + slides its children up the first time they
 * enter the viewport. Lightweight (one IntersectionObserver per instance,
 * disconnected after firing) and respects prefers-reduced-motion via CSS.
 *
 * Props:
 *   as       — element/tag to render (default 'div')
 *   delay    — reveal delay in ms (stagger lists by passing i * 80)
 *   y        — initial vertical offset in px (default 34)
 *   once     — reveal only once (default true)
 */
export default function Reveal({
  as: Tag = 'div',
  delay = 0,
  y = 34,
  once = true,
  style,
  className = '',
  children,
  ...rest
}) {
  const ref = useRef(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          if (once) io.disconnect()
        } else if (!once) {
          setVisible(false)
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    io.observe(el)
    return () => io.disconnect()
  }, [once])

  return (
    <Tag
      ref={ref}
      className={`reveal ${visible ? 'is-visible' : ''} ${className}`.trim()}
      style={{
        transitionDelay: delay ? `${delay}ms` : undefined,
        transform: visible ? undefined : `translateY(${y}px)`,
        ...style,
      }}
      {...rest}
    >
      {children}
    </Tag>
  )
}
