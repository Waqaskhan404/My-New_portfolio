'use client'
import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { useIsMobile } from '@/hooks/useIsMobile'

const projects = [
  {
    icon: '🌿', accent: '#4f46e5',
    iconBg: 'rgba(79,70,229,.12)', iconBorder: 'rgba(79,70,229,.25)',
    title: 'Star Bloom Landscaping',
    sub: 'Plant Import & Export — UAE',
    desc: 'High-performance website for a UAE-based plant business using Next.js SSR for fast load times, improved SEO, and managed full deployment on Hostinger including domain configuration.',
    tags: ['Next.js','Tailwind CSS','SSR/SEO','Hostinger'],
    url: 'https://starbloomlandscaping.ae/',
  },
  {
    icon: '🍔', accent: '#f97316',
    iconBg: 'rgba(249,115,22,.12)', iconBorder: 'rgba(249,115,22,.25)',
    title: 'Batoor.Pk',
    sub: 'Food Delivery Web App',
    desc: 'Responsive food delivery app enabling users in Peshawar to browse and order from local vendors. Component-based React architecture with Bootstrap for mobile-first design.',
    tags: ['React.js','Bootstrap','State Management'],
    url: 'https://peaceful-blancmange-7940df.netlify.app/',
  },
  {
    icon: '🚚', accent: '#7c3aed',
    iconBg: 'rgba(124,58,237,.12)', iconBorder: 'rgba(124,58,237,.25)',
    title: 'Envio By Vista',
    sub: 'Logistics Management Platform',
    desc: 'Enterprise logistics platform with role-based dashboards to manage orders, trucks, and contractors. Material UI for consistent design system and Chart.js for data analytics.',
    tags: ['React.js','Material UI','Redux','Chart.js'],
    url: 'https://dev.enviovista.com/',
    purple: true,
  },
  {
    icon: '🎨', accent: '#ec4899',
    iconBg: 'rgba(236,72,153,.12)', iconBorder: 'rgba(236,72,153,.25)',
    title: 'Appem Design',
    sub: 'Design Showcase — Personal',
    desc: 'Pixel-perfect, fully responsive design across all platforms with smooth card animations implemented in pure CSS and JavaScript for enhanced visual appeal and user interaction.',
    tags: ['HTML5','CSS3','JavaScript','CSS Animations'],
    url: 'https://appem-design.vercel.app/',
  },
  {
    icon: '⛳', accent: '#22c55e',
    iconBg: 'rgba(34,197,94,.12)', iconBorder: 'rgba(34,197,94,.25)',
    title: 'SidCap Family Clone',
    sub: 'GSAP Animation Showcase',
    desc: 'Visually engaging clone featuring interactive GSAP animations, custom scrollbar, and dynamic mouse cursor effects for an immersive, premium user experience.',
    tags: ['HTML5','CSS3','JavaScript','GSAP'],
    url: 'https://sidcup-family-golf-clone-using-html.vercel.app/',
  },
  {
    icon: '📡', accent: '#ef4444',
    iconBg: 'rgba(239,68,68,.12)', iconBorder: 'rgba(239,68,68,.25)',
    title: 'Cable Co',
    sub: 'Interactive Landing Page',
    desc: 'Modern landing page with DOM-based animations and AOS library for smooth on-scroll reveal effects, delivering an engaging and interactive user experience.',
    tags: ['HTML5','Bootstrap','JavaScript','AOS'],
    url: 'https://cableco-ten.vercel.app/',
  },
]

function LiveLink({ url, accent }) {
  const [hovered, setHovered] = useState(false)
  return (
    <a
      href={url}
      target="_blank"
      rel="noreferrer"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
        padding: '0.6rem 1rem',
        borderRadius: '10px',
        border: `1px solid ${hovered ? accent : 'rgba(15,23,42,0.12)'}`,
        background: hovered ? `${accent}14` : '#ffffff',
        color: hovered ? accent : '#475569',
        textDecoration: 'none',
        fontFamily: 'var(--font-fira, monospace)',
        fontSize: '0.78rem',
        fontWeight: 500,
        letterSpacing: '0.04em',
        transition: 'all 0.25s ease',
        boxShadow: hovered ? `0 0 18px ${accent}22` : 'none',
      }}
    >
      <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
        <circle cx="12" cy="12" r="10" />
        <line x1="2" y1="12" x2="22" y2="12" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
      Live Preview
      <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
        style={{ transform: hovered ? 'translate(2px,-2px)' : 'none', transition: 'transform 0.2s' }}>
        <line x1="7" y1="17" x2="17" y2="7" /><polyline points="7 7 17 7 17 17" />
      </svg>
    </a>
  )
}

function ProjectCard({ project, isMobile }) {
  const { icon, iconBg, iconBorder, accent, title, sub, desc, tags, url, purple } = project
  const scanRef = useRef(null)

  const triggerScan = () => {
    const el = scanRef.current
    if (!el || isMobile) return
    el.style.animation = 'none'
    void el.offsetHeight
    el.style.animation = 'scanLine 0.65s ease-out forwards'
  }

  return (
    <div style={{
      background: '#ffffff',
      border: '1px solid rgba(15,23,42,0.08)',
      borderRadius: '18px', overflow: 'hidden',
      height: '100%', transition: 'border-color .4s, box-shadow .4s',
      display: 'flex', flexDirection: 'column',
      position: 'relative',
      boxShadow: '0 1px 2px rgba(16,24,40,0.05)',
    }}
      onMouseEnter={e => {
        e.currentTarget.style.borderColor = accent
        e.currentTarget.style.boxShadow = `0 18px 44px rgba(16,24,40,.14), 0 0 0 1px ${accent}22`
        triggerScan()
      }}
      onMouseLeave={e => {
        e.currentTarget.style.borderColor = 'rgba(15,23,42,.08)'
        e.currentTarget.style.boxShadow = '0 1px 2px rgba(16,24,40,0.05)'
      }}
    >
      {/* Diagonal scan shimmer on hover */}
      <div ref={scanRef} style={{
        position: 'absolute', inset: 0,
        background: `linear-gradient(105deg, transparent 30%, ${accent}25 50%, transparent 70%)`,
        transform: 'translateX(-120%) skewX(-12deg)',
        pointerEvents: 'none', zIndex: 2,
      }} />

      {/* Colored accent top bar */}
      <div style={{
        height: '3px',
        background: `linear-gradient(90deg, ${accent}, ${accent}55, transparent)`,
        flexShrink: 0,
      }} />

      {/* Card header */}
      <div style={{ padding: '1.4rem 1.5rem 0.7rem', display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
        <div style={{
          width: '48px', height: '48px', borderRadius: '12px',
          background: iconBg, border: `1px solid ${iconBorder}`,
          display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.3rem',
        }}>{icon}</div>
        <a href={url} target="_blank" rel="noreferrer"
          style={{
            width: '34px', height: '34px', borderRadius: '8px',
            background: '#ffffff', border: '1px solid rgba(15,23,42,.1)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: '#475569', textDecoration: 'none', fontSize: '1rem',
            transition: 'all .3s', fontWeight: 700,
          }}
          onMouseEnter={e => { e.currentTarget.style.background = accent; e.currentTarget.style.color = '#ffffff'; e.currentTarget.style.borderColor = accent }}
          onMouseLeave={e => { e.currentTarget.style.background = '#ffffff'; e.currentTarget.style.color = '#475569'; e.currentTarget.style.borderColor = 'rgba(15,23,42,.1)' }}
        >↗</a>
      </div>

      {/* Card body */}
      <div style={{ padding: '0 1.5rem 1.5rem', flex: 1, display: 'flex', flexDirection: 'column' }}>
        <div style={{ fontFamily: 'var(--font-orbitron,sans-serif)', fontSize: isMobile ? '0.88rem' : '1rem', fontWeight: 700, marginBottom: '0.2rem', color: '#0f172a' }}>{title}</div>
        <div style={{ fontFamily: 'var(--font-fira,monospace)', fontSize: '0.75rem', color: accent, marginBottom: '0.7rem' }}>{sub}</div>
        <p style={{ color: '#475569', fontSize: '0.86rem', lineHeight: 1.75, marginBottom: '1rem', flex: 1 }}>{desc}</p>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.35rem', marginBottom: '1.1rem' }}>
          {tags.map(t => <span key={t} className={purple ? 'tag-p' : 'tag'}>{t}</span>)}
        </div>
        <LiveLink url={url} accent={accent} />
      </div>
    </div>
  )
}

function TiltCard({ children, isMobile, accent = '#4f46e5' }) {
  const ref = useRef(null)
  const glareRef = useRef(null)
  const borderRef = useRef(null)

  const onMove = (e) => {
    if (isMobile) return
    const el = ref.current
    if (!el) return
    const rect = el.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top
    const rx = ((y - rect.height / 2) / rect.height) * -15
    const ry = ((x - rect.width / 2) / rect.width) * 15
    // Dynamic shadow shifts direction with tilt — simulates real light
    const sx = ry * 1.5
    const sy = rx * -1.5
    el.style.transform = `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale(1.05)`
    el.style.filter = `drop-shadow(${sx}px ${sy}px 25px ${accent}40)`
    if (glareRef.current) {
      const gx = (x / rect.width) * 100
      const gy = (y / rect.height) * 100
      glareRef.current.style.background = `radial-gradient(circle at ${gx}% ${gy}%, rgba(255,255,255,0.14) 0%, transparent 60%)`
      glareRef.current.style.opacity = '1'
    }
  }

  const onEnter = () => {
    if (isMobile) return
    if (borderRef.current) borderRef.current.style.opacity = '1'
  }

  const onLeave = () => {
    const el = ref.current
    if (el) { el.style.transform = 'perspective(900px) rotateX(0) rotateY(0) scale(1)'; el.style.filter = 'none' }
    if (glareRef.current) glareRef.current.style.opacity = '0'
    if (borderRef.current) borderRef.current.style.opacity = '0'
  }

  return (
    <div ref={ref} onMouseMove={onMove} onMouseEnter={onEnter} onMouseLeave={onLeave}
      style={{ transition: 'transform 0.25s ease, filter 0.25s ease', transformStyle: 'preserve-3d', height: '100%', position: 'relative' }}>
      {/* Neon border bloom on hover */}
      {!isMobile && (
        <div ref={borderRef} style={{
          position: 'absolute', inset: '-2px',
          borderRadius: '20px',
          background: `linear-gradient(135deg, ${accent}80, #7c3aed80, ${accent}80)`,
          opacity: 0,
          transition: 'opacity 0.35s ease',
          pointerEvents: 'none',
          zIndex: 0,
          animation: 'neon-breathe 2s ease infinite',
        }} />
      )}
      <div style={{ position: 'relative', zIndex: 1, height: '100%' }}>
        {children}
      </div>
      {!isMobile && (
        <div ref={glareRef} style={{
          position: 'absolute', inset: 0,
          borderRadius: '18px',
          opacity: 0,
          transition: 'opacity 0.15s ease',
          pointerEvents: 'none',
          zIndex: 12,
        }} />
      )}
    </div>
  )
}

export default function Projects() {
  const isMobile = useIsMobile()

  return (
    <section id="projects" style={{ position: 'relative', zIndex: 1, padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial={{ opacity:0,y:40 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}
          transition={{ duration:.7 }} style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span className="section-tag">// 05. projects</span>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <div className="section-line" />
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fill, minmax(min(${isMobile ? '100%' : '320px'}, 100%), 1fr))`,
          gap: isMobile ? '1.2rem' : '1.8rem',
        }}>
          {projects.map((project, i) => (
            <motion.div key={project.title}
              initial={{ opacity:0, y:80, rotateX:-12, scale:0.93 }}
              whileInView={{ opacity:1, y:0, rotateX:0, scale:1 }}
              viewport={{ once:true, margin:'-80px' }}
              transition={{ duration:0.75, delay: isMobile ? 0 : i * 0.1, ease:[0.215,0.61,0.355,1] }}
              style={{ height: '100%', perspective: '1000px' }}
            >
              <TiltCard isMobile={isMobile} accent={project.accent}>
                <ProjectCard project={project} isMobile={isMobile} />
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
