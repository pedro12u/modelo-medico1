'use client'

import { useReveal } from '@/hooks/useReveal'
import { DIFERENCIAIS } from '@/lib/constants'

export default function Diferenciais() {
  const ref = useReveal<HTMLDivElement>(0.1)

  return (
    <section id="diferenciais" style={{ padding: '112px 0', background: '#F9FAFB' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>

        <div style={{ maxWidth: 520, marginBottom: 56 }}>
          <span className="section-label">Por que nos escolher</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.7rem,3vw,2.3rem)', color: '#0a1628', lineHeight: 1.2, marginBottom: 14 }}>
            Medicina como deveria ser.
          </h2>
          <p style={{ fontSize: 15, color: '#8A95A5', lineHeight: 1.75 }}>
            A maioria das clínicas promete excelência. Aqui, os diferenciais são práticos — você vai perceber a diferença na primeira consulta.
          </p>
        </div>

        <div ref={ref} className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 24 }}>
          {DIFERENCIAIS.map(({ number, title, text }) => (
            <div key={title} style={{ background: '#fff', border: '1px solid #E2EAF0', borderRadius: 12, padding: 32, display: 'flex', gap: 20, transition: 'box-shadow 0.2s ease' }}
              onMouseEnter={e => (e.currentTarget.style.boxShadow = '0 12px 40px rgba(10,22,40,0.09)')}
              onMouseLeave={e => (e.currentTarget.style.boxShadow = 'none')}>
              <span className="font-display" style={{ fontSize: 48, fontWeight: 600, color: '#E2EAF0', lineHeight: 1, flexShrink: 0 }}>{number}</span>
              <div>
                <div style={{ width: 36, height: 36, borderRadius: 8, background: '#EDF4FB', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 14 }}>
                    {/* Add your icon component here if needed */}
                  </div>
                <h3 style={{ fontSize: 14, fontWeight: 600, color: '#0a1628', marginBottom: 8, fontFamily: 'var(--font-body)' }}>{title}</h3>
                <p style={{ fontSize: 13, color: '#8A95A5', lineHeight: 1.7 }}>{text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
