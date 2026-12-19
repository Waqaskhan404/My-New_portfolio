'use client'
import { motion } from 'framer-motion'
import { useIsMobile } from '@/hooks/useIsMobile'

const certs = [
  { name: 'HTML and CSS in Depth', issuer: 'Meta' },
  { name: 'Introduction to Front-End Development', issuer: 'Meta' },
  { name: 'Version Control', issuer: 'Meta' },
  { name: 'Digital Design RoadShow', issuer: 'Microsoft & Telenor' },
  { name: 'IOT', issuer: 'CISCO Networking Academy' },
  { name: 'AI and Top Tech', issuer: 'Comsats University Islamabad' },
]

export default function Education() {
  const isMobile = useIsMobile()

  return (
    <section id="education" style={{ position: 'relative', zIndex: 1, padding: '6rem 2rem' }}>
      <div style={{ maxWidth: '1200px', margin: '0 auto' }}>
        <motion.div initial={{ opacity:0,y:40 }} whileInView={{ opacity:1,y:0 }} viewport={{ once:true }}
          transition={{ duration:.7 }} style={{ textAlign:'center', marginBottom:'3rem' }}>
          <span className="section-tag">// 06. education & certs</span>
          <h2 className="section-title">Education & <span>Certifications</span></h2>
          <div className="section-line" />
        </motion.div>

        <div style={{
          display: 'grid',
          gridTemplateColumns: `repeat(auto-fit, minmax(min(300px, 100%), 1fr))`,
          gap: isMobile ? '2rem' : '3rem',
        }}>
          {/* Education */}
          <motion.div initial={{ opacity:0,x:-40 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }}
            transition={{ duration:.7 }}>
            <h3 style={{
              fontFamily: 'var(--font-fira,monospace)', fontSize: '0.88rem',
              marginBottom: '1.5rem', color: '#4f46e5', letterSpacing: '0.05em',
            }}>// education</h3>

            <div style={{
              background: '#ffffff',
              border: '1px solid rgba(15,23,42,0.08)',
              borderRadius: '18px', overflow: 'hidden',
              transition: 'border-color .3s, box-shadow .3s',
              boxShadow: '0 1px 2px rgba(16,24,40,0.05)',
            }}
              onMouseEnter={e => { e.currentTarget.style.borderColor = 'rgba(79,70,229,.3)'; e.currentTarget.style.boxShadow = '0 18px 44px rgba(16,24,40,.12)' }}
              onMouseLeave={e => { e.currentTarget.style.borderColor = 'rgba(15,23,42,.08)'; e.currentTarget.style.boxShadow = '0 1px 2px rgba(16,24,40,0.05)' }}
            >
              <div style={{
                padding: '1.3rem 1.4rem',
                background: 'linear-gradient(135deg, rgba(79,70,229,0.08), rgba(124,58,237,0.08))',
                borderBottom: '1px solid rgba(15,23,42,0.07)',
                display: 'flex', alignItems: 'center', gap: '1rem',
              }}>
                <div style={{
                  width: '50px', height: '50px', borderRadius: '14px', flexShrink: 0,
                  background: 'linear-gradient(135deg,rgba(79,70,229,.18),rgba(124,58,237,.18))',
                  border: '1px solid rgba(79,70,229,.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.4rem',
                }}>🎓</div>
                <div>
                  <div style={{ fontFamily: 'var(--font-fira,monospace)', fontSize: '0.7rem', color: '#4f46e5', marginBottom: '0.2rem' }}>
                    Sep 2017 – Sep 2021
                  </div>
                  <div style={{ fontFamily: 'var(--font-orbitron,sans-serif)', fontSize: isMobile ? '0.82rem' : '0.9rem', fontWeight: 700, color: '#0f172a' }}>
                    Bachelor&apos;s in Software Engineering
                  </div>
                </div>
              </div>
              <div style={{ padding: '1.1rem 1.4rem' }}>
                <div style={{ color: '#7c3aed', fontSize: '0.88rem', fontWeight: 600, marginBottom: '0.3rem' }}>
                  Comsats University Islamabad
                </div>
                <div style={{ color: '#64748b', fontSize: '0.78rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  📍 Islamabad, Pakistan
                </div>
              </div>
            </div>
          </motion.div>

          {/* Certifications */}
          <motion.div initial={{ opacity:0,x: isMobile ? 0 : 40 }} whileInView={{ opacity:1,x:0 }} viewport={{ once:true }}
            transition={{ duration:.7 }}>
            <h3 style={{
              fontFamily: 'var(--font-fira,monospace)', fontSize: '0.88rem',
              marginBottom: '1.5rem', color: '#7c3aed', letterSpacing: '0.05em',
            }}>// certifications</h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
              {certs.map((cert, i) => (
                <motion.div key={cert.name}
                  initial={{ opacity:0, x: isMobile ? 0 : 40 }}
                  whileInView={{ opacity:1, x:0 }}
                  viewport={{ once:true }}
                  transition={{ duration:.45, delay: i * 0.07 }}
                  style={{
                    display: 'flex', alignItems: 'center', gap: '0.85rem',
                    padding: isMobile ? '0.75rem 1rem' : '0.85rem 1.1rem',
                    background: '#ffffff',
                    border: '1px solid rgba(15,23,42,0.08)',
                    borderRadius: '12px', transition: 'all .3s', cursor: 'default',
                    boxShadow: '0 1px 2px rgba(16,24,40,0.04)',
                  }}
                  onMouseEnter={e => {
                    e.currentTarget.style.borderColor = 'rgba(124,58,237,.35)'
                    e.currentTarget.style.background = 'rgba(124,58,237,.06)'
                    e.currentTarget.style.transform = isMobile ? 'none' : 'translateX(6px)'
                  }}
                  onMouseLeave={e => {
                    e.currentTarget.style.borderColor = 'rgba(15,23,42,.08)'
                    e.currentTarget.style.background = '#ffffff'
                    e.currentTarget.style.transform = 'translateX(0)'
                  }}
                >
                  <div style={{
                    width: '26px', height: '26px', borderRadius: '7px', flexShrink: 0,
                    background: 'rgba(124,58,237,.15)', border: '1px solid rgba(124,58,237,.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontFamily: 'var(--font-fira,monospace)', fontSize: '0.68rem',
                    fontWeight: 700, color: '#7c3aed',
                  }}>{String(i + 1).padStart(2, '0')}</div>

                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ color: '#0f172a', fontSize: isMobile ? '0.8rem' : '0.86rem', fontWeight: 500, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{cert.name}</div>
                    <div style={{ color: '#64748b', fontSize: '0.72rem', marginTop: '0.1rem' }}>{cert.issuer}</div>
                  </div>

                  <div style={{
                    width: '20px', height: '20px', borderRadius: '50%', flexShrink: 0,
                    background: 'rgba(34,197,94,.12)', border: '1px solid rgba(34,197,94,.3)',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    fontSize: '0.62rem', color: '#4ade80',
                  }}>✓</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
