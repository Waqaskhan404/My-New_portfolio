'use client'
import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { useIsMobile } from '@/hooks/useIsMobile'

const jobs = [
  {
    role: 'Frontend Developer',
    roleDetail: 'Next JS & React JS',
    company: 'AH Group of Companies',
    abbr: 'AHG',
    period: 'Oct 2023 – Dec 2024',
    location: 'Islamabad, Pakistan',
    desc: 'Worked on the Envio By Vista project — an enterprise logistics platform. Built and maintained operational modules for managing orders, contractors, trucks, drivers, and invoices. Designed responsive, modern UIs ensuring full cross-browser and cross-device compatibility.',
    tags: ['Next.js','React.js','Material UI','Redux','Redux Form','Chart.js'],
    color: '#4f46e5',
  },
  {
    role: 'Front End Developer',
    roleDetail: 'React JS',
    company: 'Cyber Sync Technologies',
    abbr: 'CST',
    period: 'Jul 2022 – Jul 2023',
    location: 'Peshawar, Pakistan',
    desc: 'Developed the ZKTeco Biometric Attendance System — a web-based attendance and reporting platform. Built custom React components, handled API integration with Axios, and implemented secure JWT authentication ensuring responsive and user-friendly experience.',
    tags: ['React.js','Tailwind CSS','Bootstrap','Axios','JWT'],
    color: '#7c3aed',
    purple: true,
  },
  {
    role: 'Front End Intern',
    roleDetail: 'HTML · CSS · JS',
    company: 'Geeks Hub',
    abbr: 'GH',
    period: 'Jan 2022 – Jul 2022',
    location: 'Abbottabad, Pakistan',
    desc: 'Transformed provided designs into pixel-perfect web pages with fidelity to original mock-ups. Optimized existing projects for cross-device and cross-browser compatibility, maintaining high quality standards throughout.',
    tags: ['HTML5','CSS3','JavaScript','Responsive Design'],
    color: '#ff6b6b',
  },
]

export default function Experience() {
  const isMobile   = useIsMobile()
  const timelineRef = useRef(null)

  // Scroll-driven timeline line — draws from top as section enters viewport
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 85%', 'end 30%'],
  })
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" style={{ position: 'relative', zIndex: 1, padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>

        {/* Heading */}
        <motion.div initial={{ opacity:0,y:40 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}
          transition={{ duration:.7 }} style={{ textAlign:'center', marginBottom:'3.5rem' }}>
          <span className="section-tag">// 04. work_history</span>
          <h2 className="section-title">My <span>Experience</span></h2>
          <div className="section-line" />
        </motion.div>

        {/* Timeline */}
        <div ref={timelineRef} style={{ position: 'relative', paddingLeft: isMobile ? '1.8rem' : '2.5rem' }}>

          {/* Animated vertical line */}
          <motion.div style={{
            position: 'absolute',
            left: isMobile ? '7px' : '11px',
            top: 0, bottom: 0,
            width: '2px',
            background: 'linear-gradient(180deg, #4f46e5, #7c3aed, rgba(255,107,107,0.5), transparent)',
            scaleY: lineScaleY,
            originY: 0,
          }} />

          {jobs.map(({ role, roleDetail, company, abbr, period, location, desc, tags, color, purple }, i) => (
            <motion.div key={i}
              /* Alternate: even cards from left, odd from right */
              initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60, y: 20 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.215, 0.61, 0.355, 1] }}
              style={{ position: 'relative', marginBottom: i < jobs.length - 1 ? '2.8rem' : 0 }}
            >
              {/* Timeline dot + ring */}
              <div style={{
                position: 'absolute',
                left: isMobile ? '-1.55rem' : '-2.18rem',
                top: '1.8rem',
                width: isMobile ? '18px' : '24px',
                height: isMobile ? '18px' : '24px',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
              }}>
                <div style={{
                  position: 'absolute', inset: 0, borderRadius: '50%',
                  border: `2px solid ${color}60`,
                  animation: 'pulseDot 2.5s ease infinite',
                }} />
                <div style={{
                  width: isMobile ? '8px' : '10px',
                  height: isMobile ? '8px' : '10px',
                  borderRadius: '50%',
                  background: color,
                  boxShadow: `0 0 12px ${color}, 0 0 24px ${color}66`,
                }} />
              </div>

              {/* Card */}
              <motion.div
                whileHover={isMobile ? {} : { x: 8, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                style={{
                  background: '#ffffff',
                  border: '1px solid rgba(15,23,42,0.08)',
                  borderLeft: `3px solid ${color}`,
                  borderRadius: '0 18px 18px 0',
                  overflow: 'hidden',
                  transition: 'box-shadow 0.4s ease, background 0.4s ease',
                  position: 'relative',
                  boxShadow: '0 1px 2px rgba(16,24,40,0.05)',
                }}
                onMouseEnter={e => {
                  e.currentTarget.style.boxShadow = `0 18px 44px rgba(16,24,40,0.12), -3px 0 18px ${color}18`
                  e.currentTarget.style.background = '#ffffff'
                }}
                onMouseLeave={e => {
                  e.currentTarget.style.boxShadow = '0 1px 2px rgba(16,24,40,0.05)'
                  e.currentTarget.style.background = '#ffffff'
                }}
              >
                <div style={{ position:'absolute', left:0, top:0, bottom:0, width:'120px', background:`linear-gradient(90deg, ${color}07, transparent)`, pointerEvents:'none' }} />

                {/* Card header */}
                <div style={{
                  padding: isMobile ? '1.2rem 1.2rem 1rem' : '1.6rem 1.8rem 1.2rem',
                  borderBottom: '1px solid rgba(15,23,42,0.07)',
                  display: 'flex', gap: '1rem', alignItems: 'flex-start',
                }}>
                  <motion.div
                    initial={{ scale: 0, rotate: -20 }}
                    whileInView={{ scale: 1, rotate: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.3, type: 'spring', stiffness: 200 }}
                    style={{
                      width: isMobile ? '44px' : '54px',
                      height: isMobile ? '44px' : '54px',
                      borderRadius: '14px', flexShrink: 0,
                      background: `linear-gradient(135deg, ${color}30, ${color}10)`,
                      border: `1px solid ${color}50`,
                      display: 'flex', alignItems: 'center', justifyContent: 'center',
                      fontFamily: 'var(--font-orbitron, sans-serif)',
                      fontWeight: 900, color,
                      fontSize: isMobile ? '0.58rem' : '0.65rem',
                      letterSpacing: '0.5px',
                      boxShadow: `0 0 20px ${color}18`,
                    }}>{abbr}</motion.div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ fontFamily:'var(--font-orbitron,sans-serif)', fontSize: isMobile?'0.8rem':'0.95rem', fontWeight:700, color:'#0f172a', marginBottom:'0.25rem', lineHeight:1.3 }}>{role}</div>
                    <div style={{ fontFamily:'var(--font-fira,monospace)', fontSize:'0.72rem', color:`${color}cc`, marginBottom:'0.4rem' }}>// {roleDetail}</div>
                    <div style={{ display:'flex', flexWrap:'wrap', alignItems:'center', gap:'0.4rem 0.6rem' }}>
                      <span style={{ color, fontSize: isMobile?'0.78rem':'0.85rem', fontWeight:600 }}>{company}</span>
                      <span style={{ fontFamily:'var(--font-fira,monospace)', fontSize:'0.68rem', color:'#475569', background:'rgba(15,23,42,0.04)', border:'1px solid rgba(15,23,42,0.1)', padding:'0.12rem 0.55rem', borderRadius:'20px', whiteSpace:'nowrap' }}>{period}</span>
                    </div>
                  </div>
                </div>

                {/* Card body */}
                <div style={{ padding: isMobile?'1rem 1.2rem 1.2rem':'1.2rem 1.8rem 1.6rem' }}>
                  <div style={{ color:'#475569', fontSize:'0.74rem', marginBottom:'0.85rem', display:'flex', alignItems:'center', gap:'0.35rem' }}>
                    <span>📍</span>{location}
                  </div>
                  <p style={{ color:'#475569', lineHeight:1.85, fontSize: isMobile?'0.84rem':'0.93rem', marginBottom:'1.1rem' }}>{desc}</p>
                  <div style={{ display:'flex', flexWrap:'wrap', gap:'0.4rem' }}>
                    {tags.map(t => <span key={t} className={purple?'tag-p':'tag'}>{t}</span>)}
                  </div>
                </div>
              </motion.div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
