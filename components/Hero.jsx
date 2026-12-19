'use client'
import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import { useIsMobile } from '@/hooks/useIsMobile'
import { useScramble } from '@/hooks/useScramble'
import MagneticButton from '@/components/MagneticButton'

const ROLES = ['React JS Apps.', 'Next JS Websites.', 'Beautiful UIs.', 'Fast Web Apps.', 'Digital Solutions.']

const INTRO = "Hi there! I'm Waqas Khan, a Front-End Developer based in Islamabad with over two years of experience. I build fast, responsive, and beautiful web applications using React and Next.js. Thanks for visiting my portfolio — let's create something amazing together!"

// Pick the nicest-sounding male English voice available on the device.
// Ranks modern "Natural"/neural voices first, then known good male voices.
function pickMaleVoice(voices) {
  const en = voices.filter(v => /^en(-|_)/i.test(v.lang))
  const pool = en.length ? en : voices
  const score = (v) => {
    const n = v.name.toLowerCase()
    let s = 0
    if (/natural|neural/.test(n)) s += 100          // Microsoft/Edge neural voices
    if (/online/.test(n)) s += 40
    if (/google/.test(n)) s += 35                   // Google voices (nice on Chrome)
    if (/\b(guy|ryan|christopher|eric|brandon|davis|tony|jason|aaron|liam|william|roger)\b/.test(n)) s += 60
    if (/\b(daniel|david|mark|alex|george|james|fred|arthur|rishi|ravi)\b/.test(n)) s += 30
    if (/male/.test(n) && !/female/.test(n)) s += 25
    if (/uk|gb|british/.test(n) || /en-gb/i.test(v.lang)) s += 8
    if (/female|zira|susan|hazel|linda|catherine|aria|jenny|sonia/.test(n)) s -= 80
    return s
  }
  return [...pool].sort((a, b) => score(b) - score(a))[0]
}

function useTypewriter() {
  const [text, setText] = useState('')
  const [idx, setIdx] = useState(0)
  const [deleting, setDeleting] = useState(false)
  const [wait, setWait] = useState(false)
  const pauseRef = useRef(null)

  useEffect(() => {
    return () => { clearTimeout(pauseRef.current) }
  }, [])

  useEffect(() => {
    if (wait) return
    const current = ROLES[idx]
    const timer = setTimeout(() => {
      if (!deleting) {
        if (text.length < current.length) {
          setText(current.slice(0, text.length + 1))
        } else {
          setWait(true)
          pauseRef.current = setTimeout(() => { setWait(false); setDeleting(true) }, 1600)
        }
      } else {
        if (text.length > 0) {
          setText(current.slice(0, text.length - 1))
        } else {
          setDeleting(false)
          setIdx((i) => (i + 1) % ROLES.length)
        }
      }
    }, deleting ? 38 : 75)
    return () => clearTimeout(timer)
  }, [text, deleting, idx, wait])

  return text
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] },
})

/* ── Avatar that introduces himself ── */
function IntroAvatar({ isMobile }) {
  const [active, setActive]   = useState(false) // bubble visible
  const [typed, setTyped]     = useState('')
  const typeRef = useRef(null)
  const utterRef = useRef(null)
  const hideRef = useRef(null)
  const capRef = useRef(null)

  // Cleanup on unmount: stop any speech + timers
  useEffect(() => {
    return () => {
      clearInterval(typeRef.current)
      clearTimeout(hideRef.current)
      clearTimeout(capRef.current)
      if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel()
    }
  }, [])

  const stop = () => {
    clearInterval(typeRef.current)
    clearTimeout(hideRef.current)
    clearTimeout(capRef.current)
    if (typeof window !== 'undefined' && window.speechSynthesis) window.speechSynthesis.cancel()
    setActive(false)
    setTyped('')
  }

  const introduce = () => {
    if (active) { stop(); return }
    setActive(true)
    setTyped('')

    // Type the intro out, char by char
    let i = 0
    clearInterval(typeRef.current)
    clearTimeout(hideRef.current)
    clearTimeout(capRef.current)
    typeRef.current = setInterval(() => {
      i += 1
      setTyped(INTRO.slice(0, i))
      if (i >= INTRO.length) {
        clearInterval(typeRef.current)
        // If speech isn't carrying the ending (unsupported/blocked/silent),
        // auto-hide after a short readable pause once typing is done.
        hideRef.current = setTimeout(() => {
          const s = typeof window !== 'undefined' ? window.speechSynthesis : null
          if (!s || !s.speaking) stop()
        }, 2600)
      }
    }, 28)

    // Hard safety cap: never let the bubble linger indefinitely
    capRef.current = setTimeout(stop, 30000)

    // Speak it aloud with the best available male voice (best-effort)
    speak(INTRO)
  }

  // Speaks text; waits for voices to load if the browser hasn't populated them yet
  const speak = (text) => {
    try {
      const synth = window.speechSynthesis
      if (!synth) return
      synth.cancel()
      const go = () => {
        const u = new SpeechSynthesisUtterance(text)
        const v = pickMaleVoice(synth.getVoices())
        if (v) { u.voice = v; u.lang = v.lang }
        else u.lang = 'en-US'
        u.rate = 0.97    // natural, unhurried pace
        u.pitch = 0.95   // warm masculine tone
        u.volume = 1
        // Introduction complete → hide the bubble.
        // Guard against instant onend (no real voice installed): only treat it
        // as "complete" if speech actually ran; otherwise the typing fallback hides it.
        const started = Date.now()
        u.onend = () => {
          utterRef.current = null
          if (Date.now() - started > 3000) stop()
        }
        u.onerror = () => { utterRef.current = null }
        utterRef.current = u
        synth.speak(u)
      }
      if (synth.getVoices().length) go()
      else synth.addEventListener('voiceschanged', go, { once: true })
    } catch { /* speech unsupported — typed bubble still shows */ }
  }

  const size = isMobile ? 180 : 256

  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1.1rem', position: 'relative' }}>

      {/* Avatar + floating speech bubble (bubble is absolute so it never grows the hero) */}
      <div style={{ position: 'relative', display: 'flex', justifyContent: 'center' }}>

      <div style={{
        position: 'absolute', zIndex: 6, pointerEvents: 'none',
        width: isMobile ? '240px' : '280px',
        ...(isMobile
          ? { top: 'calc(100% + 14px)', left: '50%', transform: 'translateX(-50%)' }
          : { right: 'calc(100% + 18px)', top: '50%', transform: 'translateY(-50%)' }),
      }}>
      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            style={{
              position: 'relative',
              background: '#ffffff',
              border: '1px solid rgba(79,70,229,0.18)',
              borderRadius: '16px',
              padding: '0.85rem 1rem',
              boxShadow: '0 16px 40px rgba(16,24,40,0.16)',
              fontSize: isMobile ? '0.78rem' : '0.82rem',
              lineHeight: 1.55,
              color: '#334155',
              textAlign: 'left',
            }}
          >
            <span style={{ fontSize: '0.68rem', fontWeight: 700, color: '#4f46e5', fontFamily: 'var(--font-fira, monospace)', display: 'block', marginBottom: '0.3rem' }}>
              Waqas says:
            </span>
            {typed}
            <span style={{ color: '#4f46e5', animation: 'pulseDot 1s ease infinite' }}>▍</span>
            {/* tail — points to the avatar (right edge on desktop, top on mobile) */}
            <span style={{
              position: 'absolute',
              width: '13px', height: '13px', background: '#ffffff',
              ...(isMobile
                ? { top: '-6px', left: '50%', transform: 'translateX(-50%) rotate(45deg)', borderLeft: '1px solid rgba(79,70,229,0.18)', borderTop: '1px solid rgba(79,70,229,0.18)' }
                : { right: '-6px', top: '50%', transform: 'translateY(-50%) rotate(45deg)', borderTop: '1px solid rgba(79,70,229,0.18)', borderRight: '1px solid rgba(79,70,229,0.18)' }),
            }} />
          </motion.div>
        )}
      </AnimatePresence>
      </div>

      {/* Avatar */}
      <motion.div
        animate={active ? { y: [0, -6, 0] } : { y: 0 }}
        transition={active ? { duration: 1.1, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.3 }}
        style={{ position: 'relative', width: size, height: size }}
      >
        {/* Rotating gradient ring */}
        <div style={{
          position: 'absolute', inset: '-6px', borderRadius: '50%',
          background: 'conic-gradient(from 0deg, #4f46e5, #7c3aed, #ec4899, #4f46e5)',
          animation: 'spin-slow 6s linear infinite',
          padding: '6px',
          WebkitMask: 'radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 6px))',
          mask: 'radial-gradient(farthest-side, transparent calc(100% - 6px), #000 calc(100% - 6px))',
        }} />

        {/* Avatar face */}
        <div style={{
          position: 'absolute', inset: 0, borderRadius: '50%',
          background: 'linear-gradient(145deg, #eef0ff, #f7f8ff)',
          border: '1px solid rgba(15,23,42,0.06)',
          overflow: 'hidden',
        }}>
          <img
            src="/avatar.png"
            alt="Waqas Khan"
            draggable={false}
            style={{
              width: '100%', height: '100%',
              objectFit: 'cover', objectPosition: 'center top',
              display: 'block', userSelect: 'none',
            }}
          />
        </div>

        {/* Waving hand badge */}
        <div style={{
          position: 'absolute', bottom: isMobile ? '2px' : '8px', right: isMobile ? '2px' : '8px',
          width: isMobile ? '36px' : '46px', height: isMobile ? '36px' : '46px',
          borderRadius: '50%', background: '#ffffff',
          border: '1px solid rgba(15,23,42,0.08)',
          boxShadow: '0 6px 16px rgba(16,24,40,0.14)',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          fontSize: isMobile ? '1.1rem' : '1.4rem',
        }}>
          <span style={{
            display: 'inline-block', transformOrigin: '70% 70%',
            animation: active ? 'hero-wave 0.6s ease-in-out infinite' : 'none',
          }}>👋</span>
        </div>

        {/* Online status dot */}
        <div style={{
          position: 'absolute', top: isMobile ? '6px' : '14px', right: isMobile ? '6px' : '14px',
          width: '13px', height: '13px', borderRadius: '50%',
          background: '#22c55e', border: '2.5px solid #ffffff',
          boxShadow: '0 0 8px rgba(34,197,94,0.6)',
        }} />
      </motion.div>
      </div>

      {/* Introduce button */}
      <button
        onClick={introduce}
        style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.7rem 1.5rem', borderRadius: '50px',
          border: 'none', cursor: 'pointer', fontFamily: 'inherit',
          fontWeight: 700, fontSize: isMobile ? '0.85rem' : '0.9rem',
          color: active ? '#4f46e5' : '#ffffff',
          background: active ? 'rgba(79,70,229,0.1)' : 'linear-gradient(135deg, #4f46e5, #7c3aed)',
          boxShadow: active ? 'none' : '0 8px 22px rgba(79,70,229,0.3)',
          transition: 'transform .2s, box-shadow .2s, background .3s, color .3s',
        }}
        onMouseEnter={e => { if (!active) { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = '0 12px 28px rgba(79,70,229,0.42)' } }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'none'; if (!active) e.currentTarget.style.boxShadow = '0 8px 22px rgba(79,70,229,0.3)' }}
      >
        {active ? '◼ Stop' : '👋 Introduce Me'}
      </button>
    </div>
  )
}

export default function Hero() {
  const typed    = useTypewriter()
  const isMobile = useIsMobile()
  const heroName = useScramble('Waqas Khan', 1100)

  const { scrollY } = useScroll()
  const heroY       = useTransform(scrollY, [0, 520], [0, -70])
  const heroOpacity = useTransform(scrollY, [0, 420], [1, 0])

  const alignLeft = !isMobile

  return (
    <section id="hero" style={{
      minHeight: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      position: 'relative', zIndex: 1,
      padding: isMobile ? '5rem 1.2rem 3rem' : '0 2rem',
      overflow: 'hidden',
    }}>
      <motion.div
        style={{ y: heroY, opacity: heroOpacity, width: '100%', maxWidth: isMobile ? '760px' : '1050px', position: 'relative', zIndex: 1 }}
      >
        {/* Frosted glass hero panel */}
        <motion.div
          initial={{ opacity: 0, y: 40, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          style={{
            background: '#ffffff',
            border: '1px solid rgba(15,23,42,0.08)',
            borderRadius: isMobile ? '24px' : '32px',
            padding: isMobile ? '2.2rem 1.5rem' : '3.2rem 3rem',
            boxShadow: '0 1px 2px rgba(16,24,40,0.05), 0 30px 70px rgba(16,24,40,0.1)',
            position: 'relative', overflow: 'visible',
            display: 'grid',
            gridTemplateColumns: isMobile ? '1fr' : '1.15fr 0.85fr',
            gap: isMobile ? '2rem' : '2.5rem',
            alignItems: 'center',
          }}
        >
          {/* top gradient hairline */}
          <div style={{
            position: 'absolute', top: 0, left: 0, right: 0, height: '2px',
            background: 'linear-gradient(90deg, transparent, #4f46e5, #7c3aed, #6366f1, transparent)',
          }} />

          {/* ── Left: text ── */}
          <div style={{ textAlign: alignLeft ? 'left' : 'center', order: isMobile ? 2 : 1 }}>
            {/* Available badge */}
            <motion.div {...fadeUp(0.15)} style={{
              display: 'inline-flex', alignItems: 'center', gap: '8px',
              padding: '6px 16px', borderRadius: '50px',
              border: '1px solid rgba(34,197,94,0.35)',
              background: 'rgba(34,197,94,0.1)',
              marginBottom: '1.3rem',
              fontSize: isMobile ? '0.72rem' : '0.82rem',
              color: '#15803d',
              fontFamily: 'var(--font-fira, monospace)',
            }}>
              <span style={{
                width: '7px', height: '7px', borderRadius: '50%',
                background: '#22c55e', display: 'block',
                animation: 'blink-dot 1.5s ease infinite',
              }} />
              Available for new opportunities
            </motion.div>

            <motion.p {...fadeUp(0.25)} style={{
              fontFamily: 'var(--font-fira, monospace)', color: '#4f46e5',
              fontSize: isMobile ? '0.9rem' : '1.05rem', marginBottom: '0.6rem',
            }}>&lt; Hello, World! /&gt;</motion.p>

            <motion.h1 {...fadeUp(0.4)} style={{
              fontFamily: 'var(--font-orbitron, sans-serif)',
              fontSize: 'clamp(2.2rem,7vw,4.6rem)', fontWeight: 900,
              lineHeight: 1.05, marginBottom: '0.9rem',
            }}>
              <span className="gradient-text" style={{ display: 'block' }}>{heroName}</span>
            </motion.h1>

            <motion.div {...fadeUp(0.55)} style={{
              fontSize: 'clamp(0.95rem,3vw,1.4rem)', color: '#475569',
              marginBottom: '1.2rem', fontFamily: 'var(--font-fira, monospace)',
            }}>
              I build&nbsp;
              <span style={{ color: '#4f46e5', fontWeight: 600 }}>{typed}</span>
              <span style={{ color: '#4f46e5', opacity: 0.7, animation: 'pulseDot 1s ease infinite' }}>|</span>
            </motion.div>

            <motion.p {...fadeUp(0.7)} style={{
              fontSize: isMobile ? '0.92rem' : '1.02rem', color: '#64748b',
              maxWidth: '520px', margin: alignLeft ? '0 0 2rem' : '0 auto 2rem', lineHeight: 1.85,
            }}>
              A driven Front-End Developer with 2+ years of expertise in modern web technologies —
              crafting responsive, performant, and visually stunning digital experiences.
            </motion.p>

            {/* CTA buttons */}
            <motion.div {...fadeUp(0.85)} style={{
              display: 'flex', gap: '1rem',
              justifyContent: alignLeft ? 'flex-start' : 'center',
              flexDirection: isMobile ? 'column' : 'row',
              alignItems: isMobile ? 'stretch' : 'center',
              width: isMobile ? 'min(100%, 320px)' : 'auto',
              margin: isMobile ? '0 auto' : undefined,
              flexWrap: 'wrap',
            }}>
              <MagneticButton>
                <a href="#projects" className="btn-p">View My Work</a>
              </MagneticButton>
              <MagneticButton>
                <a href="#contact" className="btn-s">Hire Me</a>
              </MagneticButton>
            </motion.div>
          </div>

          {/* ── Right: avatar ── */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5, ease: [0.22, 1, 0.36, 1] }}
            style={{ order: isMobile ? 1 : 2, display: 'flex', justifyContent: 'center' }}
          >
            <IntroAvatar isMobile={isMobile} />
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.4 }}
        style={{ position: 'absolute', bottom: '2rem', left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '4px' }}>
        {[0,1,2].map(i => (
          <span key={i} style={{
            display: 'block', width: '14px', height: '14px',
            borderRight: '2px solid #4f46e5', borderBottom: '2px solid #4f46e5',
            transform: 'rotate(45deg)',
            animation: `scrollArrow 1.5s ease infinite ${i * 0.2}s`,
          }} />
        ))}
      </motion.div>
    </section>
  )
}
