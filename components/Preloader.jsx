'use client'
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

/**
 * Lightweight loader: a single CSS-animated gradient spinner (GPU transform only)
 * plus the WK monogram. No JS animation loops, no progress interval, no blobs —
 * and it clears as soon as the page is ready instead of lingering.
 */
export default function Preloader() {
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let hide, fallback
    const finish = () => { hide = setTimeout(() => setLoading(false), 300) }

    if (document.readyState === 'complete') {
      finish()
    } else {
      window.addEventListener('load', finish, { once: true })
      fallback = setTimeout(() => setLoading(false), 1400) // safety net
    }

    return () => { clearTimeout(hide); clearTimeout(fallback) }
  }, [])

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: 'easeInOut' }}
          style={{
            position: 'fixed', inset: 0, zIndex: 100000,
            background: '#f7f8fc',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <div style={{ position: 'relative', width: 92, height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            {/* Comet-tail gradient spinner (pure CSS) */}
            <div style={{
              position: 'absolute', inset: 0, borderRadius: '50%',
              background: 'conic-gradient(from 0deg, rgba(79,70,229,0) 0%, rgba(79,70,229,0.15) 40%, #7c3aed 85%, #4f46e5 100%)',
              WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 4px))',
              mask: 'radial-gradient(farthest-side, transparent calc(100% - 4px), #000 calc(100% - 4px))',
              animation: 'spin-slow 0.85s linear infinite',
            }} />
            <span style={{
              fontFamily: 'var(--font-orbitron, sans-serif)',
              fontWeight: 900, fontSize: '1.55rem', letterSpacing: '0.04em',
              background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
              WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text',
              userSelect: 'none',
            }}>WK</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
