'use client'

const SZ = 115

const FACES = [
  { label: 'React',      color: '#61DAFB', tf: `rotateY(0deg)    translateZ(${SZ / 2}px)` },
  { label: 'Next.js',    color: '#ffffff', tf: `rotateY(180deg)  translateZ(${SZ / 2}px)` },
  { label: 'TypeScript', color: '#3178C6', tf: `rotateY(-90deg)  translateZ(${SZ / 2}px)` },
  { label: 'Tailwind',   color: '#06B6D4', tf: `rotateY(90deg)   translateZ(${SZ / 2}px)` },
  { label: 'Redux',      color: '#764ABC', tf: `rotateX(90deg)   translateZ(${SZ / 2}px)` },
  { label: 'JavaScript', color: '#F7DF1E', tf: `rotateX(-90deg)  translateZ(${SZ / 2}px)` },
]

export default function TechCube3D() {
  return (
    /* Outer: absolute positioning + vertical centering (no animation here) */
    <div style={{
      position: 'absolute',
      right: '4%',
      top: '50%',
      transform: 'translateY(-50%)',
      pointerEvents: 'none',
      zIndex: 0,
      opacity: 0.78,
    }}>
      {/* Middle: float up/down animation */}
      <div style={{
        animation: 'cube-float 7s ease-in-out infinite',
        perspective: '650px',
      }}>
        {/* Inner: 3D spin rotation */}
        <div style={{
          width: SZ,
          height: SZ,
          position: 'relative',
          transformStyle: 'preserve-3d',
          animation: 'cube-spin 18s linear infinite',
        }}>
          {FACES.map(({ label, color, tf }) => (
            <div
              key={label}
              style={{
                position: 'absolute',
                width: SZ,
                height: SZ,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: `linear-gradient(135deg, ${color}18, ${color}06)`,
                border: `1px solid ${color}48`,
                borderRadius: '14px',
                color,
                fontFamily: 'var(--font-fira, monospace)',
                fontSize: label.length > 8 ? '0.62rem' : '0.76rem',
                fontWeight: 700,
                letterSpacing: '0.02em',
                transform: tf,
                boxShadow: `0 0 28px ${color}22, inset 0 0 22px ${color}08`,
              }}
            >
              {label}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
