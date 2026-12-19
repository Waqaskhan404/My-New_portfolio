'use client'
import { useState } from 'react'
import { motion } from 'framer-motion'
import { useIsMobile } from '@/hooks/useIsMobile'

const services = [
  {
    icon: '⚡',
    title: 'Web App Development',
    desc: 'Blazing-fast, scalable apps with React.js and Next.js — clean architecture, reusable components, and production-ready code delivered on time.',
    tags: ['React.js', 'Next.js', 'TypeScript'],
    color: '#4f46e5',
    gradient: 'linear-gradient(135deg, rgba(79,70,229,0.07), rgba(79,70,229,0.015))',
    border: 'rgba(79,70,229,0.18)',
    glow: 'rgba(79,70,229,0.2)',
    back: {
      headline: 'Why React + Next.js?',
      points: [
        'SSR/SSG for sub-second load times & top SEO',
        'Reusable components → faster feature delivery',
        'Production-ready, well-structured code every time',
      ],
    },
  },
  {
    icon: '🎨',
    title: 'Responsive UI/UX',
    desc: 'Pixel-perfect, mobile-first interfaces that delight users on every device — translating designs into polished, interactive experiences.',
    tags: ['Tailwind CSS', 'Material UI', 'CSS3'],
    color: '#7c3aed',
    gradient: 'linear-gradient(135deg, rgba(124,58,237,0.08), rgba(124,58,237,0.02))',
    border: 'rgba(124,58,237,0.18)',
    glow: 'rgba(124,58,237,0.2)',
    back: {
      headline: 'Mobile-first by default',
      points: [
        'Pixel-perfect across all screen sizes & devices',
        'WCAG-aware, accessible component design',
        'Micro-animations and interactions users love',
      ],
    },
  },
  {
    icon: '🚀',
    title: 'Performance & SEO',
    desc: 'Optimized Core Web Vitals, SSR/SSG, and technical SEO — your site loads fast, ranks high, and converts visitors into customers.',
    tags: ['Next.js SSR', 'Web Vitals', 'SEO'],
    color: '#ff6b6b',
    gradient: 'linear-gradient(135deg, rgba(255,107,107,0.08), rgba(255,107,107,0.02))',
    border: 'rgba(255,107,107,0.18)',
    glow: 'rgba(255,107,107,0.2)',
    back: {
      headline: 'Speed = Conversions',
      points: [
        'Core Web Vitals score 90+ as a baseline target',
        'Structured data & Open Graph for rich previews',
        'Lazy-loading & code-splitting built in from day one',
      ],
    },
  },
  {
    icon: '🔗',
    title: 'API & State Management',
    desc: 'Seamless REST API integration, Redux Toolkit & TanStack Query, and secure JWT authentication — robust data flows for complex applications.',
    tags: ['REST APIs', 'Redux', 'JWT Auth'],
    color: '#f97316',
    gradient: 'linear-gradient(135deg, rgba(249,115,22,0.08), rgba(249,115,22,0.02))',
    border: 'rgba(249,115,22,0.18)',
    glow: 'rgba(249,115,22,0.2)',
    back: {
      headline: 'Rock-solid data layer',
      points: [
        'Optimistic updates & caching with TanStack Query',
        'JWT + refresh token auth flows, handled securely',
        'Redux Toolkit for scalable global state management',
      ],
    },
  },
]

const container = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const item = {
  hidden: { opacity: 0, y: 50 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
}

function FlipCard({ children, back, color, gradient, isMobile }) {
  const [flipped, setFlipped] = useState(false)

  if (isMobile) return <>{children}</>

  const t = 'transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)'

  return (
    <div
      style={{ perspective: '1200px', height: '400px', cursor: 'default', position: 'relative' }}
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
    >
      {/* Front face — each face owns its own rotateY so overflow:hidden works */}
      <div style={{
        position: 'absolute', inset: 0,
        borderRadius: '24px', overflow: 'hidden',
        backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
        transition: t,
        transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
      }}>
        {children}
      </div>

      {/* Back face — starts at -180, rotates to 0 */}
      <div style={{
        position: 'absolute', inset: 0,
        borderRadius: '24px', overflow: 'hidden',
        backfaceVisibility: 'hidden', WebkitBackfaceVisibility: 'hidden',
        transition: t,
        transform: flipped ? 'rotateY(0deg)' : 'rotateY(-180deg)',
        background: `linear-gradient(135deg, #ffffff, ${color}0c)`,
        border: `1px solid ${color}40`,
        padding: '2rem',
        display: 'flex', flexDirection: 'column', justifyContent: 'center',
        boxShadow: `0 18px 44px rgba(16,24,40,0.12), 0 0 0 1px ${color}10`,
      }}>
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '3px', background: `linear-gradient(90deg, transparent, ${color}, transparent)` }} />
        <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, height: '1px', background: `linear-gradient(90deg, transparent, ${color}55, transparent)` }} />

        <div style={{
          fontFamily: 'var(--font-orbitron, sans-serif)',
          fontSize: '1rem', fontWeight: 700, color,
          marginBottom: '1.4rem', letterSpacing: '0.03em',
        }}>{back.headline}</div>

        <ul style={{ listStyle: 'none', padding: 0, margin: '0 0 1.8rem', display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
          {back.points.map((p, pi) => (
            <li key={p} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.7rem', color: '#475569', fontSize: '0.9rem', lineHeight: 1.6 }}>
              <span style={{
                width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                background: `${color}18`, border: `1px solid ${color}40`,
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '0.55rem', color, fontWeight: 900, marginTop: '0.12rem',
              }}>{pi + 1}</span>
              {p}
            </li>
          ))}
        </ul>

        <a href="#contact" style={{
          display: 'inline-flex', alignItems: 'center', gap: '0.5rem',
          padding: '0.65rem 1.5rem',
          background: `${color}18`, border: `1px solid ${color}50`,
          borderRadius: '50px', color, textDecoration: 'none',
          fontSize: '0.82rem', fontFamily: 'var(--font-fira, monospace)', fontWeight: 600,
          alignSelf: 'flex-start', transition: 'all 0.25s ease',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = `${color}30`; e.currentTarget.style.transform = 'translateX(5px)' }}
          onMouseLeave={e => { e.currentTarget.style.background = `${color}18`; e.currentTarget.style.transform = 'none' }}
        >
          Let&apos;s chat <span style={{ fontSize: '1rem' }}>→</span>
        </a>
      </div>
    </div>
  )
}

export default function Services() {
  const isMobile = useIsMobile()

  return (
    <section id="services" style={{ position: 'relative', zIndex: 1, padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        <motion.div
          initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{ textAlign: 'center', marginBottom: '3.5rem' }}
        >
          <span className="section-tag">// 02. what_i_offer</span>
          <h2 className="section-title">My <span>Services</span></h2>
          <div className="section-line" />
          <p style={{
            color: '#475569', maxWidth: '520px', margin: '1.2rem auto 0',
            fontSize: isMobile ? '0.9rem' : '1rem', lineHeight: 1.8,
          }}>
            End-to-end frontend solutions — from idea to deployed product.
            {!isMobile && <span style={{ color: '#4f46e588', fontSize: '0.9rem' }}> Hover to flip.</span>}
          </p>
        </motion.div>

        <motion.div
          variants={container} initial="hidden" whileInView="show" viewport={{ once: true }}
          style={{
            display: 'grid',
            gridTemplateColumns: `repeat(auto-fit, minmax(min(${isMobile ? '100%' : '265px'}, 100%), 1fr))`,
            gap: isMobile ? '1.2rem' : '1.8rem',
            marginBottom: '3.5rem',
          }}
        >
          {services.map(({ icon, title, desc, tags, color, gradient, border, glow, back }, index) => (
            <motion.div key={title} variants={item}
              whileHover={isMobile ? { y: -4 } : {}}
              style={{ height: isMobile ? 'auto' : '340px' }}
            >
              <FlipCard back={back} color={color} gradient={gradient} isMobile={isMobile}>
                <div
                  style={{
                    background: gradient,
                    border: `1px solid ${border}`,
                    borderRadius: '24px',
                    padding: isMobile ? '1.6rem' : '2rem',
                    position: 'relative',
                    transition: 'box-shadow 0.35s ease, border-color 0.35s ease',
                    cursor: 'default', height: isMobile ? 'auto' : '100%',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.boxShadow = `0 25px 60px rgba(0,0,0,0.4), 0 0 40px ${glow}`
                    e.currentTarget.style.borderColor = color
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.boxShadow = 'none'
                    e.currentTarget.style.borderColor = border
                  }}
                >
                  {/* Top gradient bar */}
                  <div style={{
                    position: 'absolute', top: 0, left: 0, right: 0, height: '3px',
                    background: `linear-gradient(90deg, ${color}, ${color}55, transparent)`,
                  }} />

                  {/* Big number watermark — behind all content */}
                  <div style={{
                    position: 'absolute', bottom: '-1rem', right: '0.6rem',
                    fontFamily: 'var(--font-orbitron, sans-serif)',
                    fontSize: isMobile ? '5.5rem' : '7.5rem', fontWeight: 900,
                    color: `${color}0a`, lineHeight: 1,
                    pointerEvents: 'none', userSelect: 'none', letterSpacing: '-4px',
                    zIndex: 0,
                  }}>{String(index + 1).padStart(2, '0')}</div>

                  {/* Counter badge */}
                  <div style={{
                    position: 'absolute', top: '1.2rem', right: '1.2rem',
                    fontFamily: 'var(--font-fira, monospace)',
                    fontSize: '0.62rem', color: `${color}85`,
                    background: `${color}12`, border: `1px solid ${color}28`,
                    borderRadius: '20px', padding: '0.18rem 0.55rem', fontWeight: 700,
                  }}>{String(index + 1).padStart(2, '0')}/{services.length.toString().padStart(2, '0')}</div>

                  {/* Icon */}
                  <div style={{
                    width: isMobile ? '58px' : '68px', height: isMobile ? '58px' : '68px',
                    borderRadius: '20px',
                    background: `linear-gradient(135deg, ${color}28, ${color}08)`,
                    border: `1px solid ${color}45`,
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: isMobile ? '1.7rem' : '2rem',
                    marginBottom: '1.3rem',
                    boxShadow: `0 0 35px ${color}22, inset 0 0 25px ${color}08`,
                  }}>{icon}</div>

                  {/* Title */}
                  <h3 style={{
                    fontFamily: 'var(--font-orbitron, sans-serif)',
                    fontSize: isMobile ? '0.92rem' : '1.05rem', fontWeight: 700,
                    color: '#0f172a', marginBottom: '0.75rem', letterSpacing: '0.02em',
                  }}>{title}</h3>

                  {/* Description — clamped to 3 lines so it never pushes tags out */}
                  <p style={{
                    color: '#475569', fontSize: isMobile ? '0.85rem' : '0.9rem',
                    lineHeight: 1.8, marginBottom: '1.3rem',
                    display: '-webkit-box', WebkitLineClamp: 3,
                    WebkitBoxOrient: 'vertical', overflow: 'hidden',
                  }}>{desc}</p>

                  {/* Separator */}
                  <div style={{
                    height: '1px',
                    background: `linear-gradient(90deg, ${color}45, transparent)`,
                    marginBottom: '1rem',
                  }} />

                  {/* Tags */}
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem' }}>
                    {tags.map(t => (
                      <span key={t} style={{
                        fontFamily: 'var(--font-fira, monospace)', fontSize: '0.68rem',
                        padding: '0.22rem 0.65rem', borderRadius: '6px',
                        background: `${color}12`, border: `1px solid ${color}32`, color,
                      }}>{t}</span>
                    ))}
                  </div>
                </div>
              </FlipCard>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA strip */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.7 }}
          style={{
            background: 'linear-gradient(135deg, rgba(79,70,229,0.06), rgba(124,58,237,0.06))',
            border: '1px solid rgba(79,70,229,0.15)',
            borderRadius: '24px',
            padding: isMobile ? '1.8rem 1.4rem' : '2.4rem 3rem',
            display: 'flex', flexDirection: isMobile ? 'column' : 'row',
            alignItems: 'center', justifyContent: 'space-between',
            gap: '1.5rem', textAlign: isMobile ? 'center' : 'left',
            position: 'relative', overflow: 'hidden',
          }}
        >
          <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: '2px', background: 'linear-gradient(90deg,transparent,#4f46e5,#7c3aed,transparent)' }} />
          <div>
            <div style={{
              fontFamily: 'var(--font-orbitron, sans-serif)',
              fontSize: isMobile ? '1rem' : '1.3rem', fontWeight: 700, color: '#0f172a', marginBottom: '0.4rem',
            }}>Have a project in mind?</div>
            <div style={{ color: '#475569', fontSize: isMobile ? '0.85rem' : '0.95rem' }}>
              Let&apos;s turn your idea into a fast, beautiful web experience.
            </div>
          </div>
          <a href="#contact" style={{
            padding: '1rem 2.4rem',
            background: 'linear-gradient(135deg, #4f46e5, #7c3aed)',
            color: '#ffffff', borderRadius: '50px', fontWeight: 700,
            fontSize: '0.92rem', textDecoration: 'none', whiteSpace: 'nowrap',
            flexShrink: 0, transition: 'transform 0.25s, box-shadow 0.25s',
            display: 'inline-block', boxShadow: '0 8px 22px rgba(79,70,229,0.28)',
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-4px) scale(1.03)'; e.currentTarget.style.boxShadow = '0 16px 38px rgba(79,70,229,0.42)' }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0) scale(1)'; e.currentTarget.style.boxShadow = '0 8px 22px rgba(79,70,229,0.28)' }}
          >
            Let&apos;s Work Together →
          </a>
        </motion.div>

      </div>
    </section>
  )
}
