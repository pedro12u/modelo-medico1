'use client'

import { Star } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { DEPOIMENTOS, DOCTOR } from '@/lib/constants'

export default function Depoimentos() {
  const ref = useReveal<HTMLDivElement>(0.1)

  return (
    <section id="depoimentos" style={{ padding: '112px 0', background: '#0a1628' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>

        <div style={{ maxWidth: 520, marginBottom: 56 }}>
          <span className="section-label" style={{ color: '#4A9DD4' }}>Depoimentos</span>
          <h2 className="font-display" style={{ fontSize: 'clamp(1.7rem,3vw,2.3rem)', color: '#F9FAFB', lineHeight: 1.2, marginBottom: 14 }}>
            O que nossos pacientes falam.
          </h2>
          <p style={{ fontSize: 15, color: '#8A95A5', lineHeight: 1.75 }}>
            Mais de {DOCTOR.reviews} avaliações com média {DOCTOR.rating} no Google.
          </p>
        </div>

        <div ref={ref} className="stagger" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: 20 }}>
          {DEPOIMENTOS.map(({ name, role, avatar, stars, text }) => (
            <div key={name} style={{ background: '#0f2040', border: '1px solid rgba(46,126,184,0.2)', borderRadius: 14, padding: 28, display: 'flex', flexDirection: 'column', gap: 20 }}>
              <div style={{ display: 'flex', gap: 4 }}>
                {Array.from({ length: stars }).map((_, i) => <Star key={i} size={13} fill="#4A9DD4" color="#4A9DD4" />)}
              </div>
              <p style={{ fontSize: 14, color: '#C9D3DF', lineHeight: 1.75, flex: 1 }}>"{text}"</p>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, paddingTop: 16, borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#2E7EB8', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 12, fontWeight: 600, color: '#fff', flexShrink: 0 }}>
                  {avatar}
                </div>
                <div>
                  <p style={{ fontSize: 13, fontWeight: 600, color: '#F9FAFB' }}>{name}</p>
                  <p style={{ fontSize: 12, color: '#8A95A5' }}>{role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
