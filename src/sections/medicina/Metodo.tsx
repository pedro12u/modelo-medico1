'use client'
import { useReveal } from '@/hooks/useReveal'
import { DIFERENCIAIS } from '@/lib/constants'

export default function Metodo() {
  const ref = useReveal<HTMLDivElement>(0.08)
  return (
    <section id="metodo" style={{ background:'var(--paper)',padding:'140px 0',borderTop:'1px solid var(--edge)' }}>
      <div style={{ maxWidth:1200,margin:'0 auto',padding:'0 40px' }}>

        <div className="metodo-header" style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:100 }}>
          <span className="eyebrow">O Método</span>
          <h2 className="f-display metodo-h2" style={{ fontSize:'clamp(28px,3.5vw,48px)',fontWeight:300,color:'var(--ink)',lineHeight:1.15,letterSpacing:'-0.01em',textAlign:'right' }}>
            Quatro razões pelas<br/>quais isso funciona.
          </h2>
        </div>

        <div ref={ref} className="stagger metodo-grid" style={{ display:'grid',gridTemplateColumns:'repeat(4,1fr)',gap:1,background:'var(--edge)' }}>
          {DIFERENCIAIS.map(({number,title,text})=>(
            <div key={number} style={{ background:'var(--paper)',padding:'48px 36px',transition:'background 0.3s ease' }}
              onMouseEnter={e=>(e.currentTarget.style.background='var(--section-alt)')}
              onMouseLeave={e=>(e.currentTarget.style.background='var(--paper)')}>
              <p className="f-display" style={{ fontSize:72,fontWeight:300,color:'var(--edge)',lineHeight:1,marginBottom:32,letterSpacing:'-0.02em' }}>{number}</p>
              <span className="rule-accent" style={{ marginBottom:24 }}/>
              <h3 style={{ fontSize:14,fontWeight:600,color:'var(--ink)',marginBottom:16,letterSpacing:'0.02em',fontFamily:'var(--f-body)' }}>{title}</h3>
              <p style={{ fontSize:13,color:'var(--mist)',lineHeight:1.75 }}>{text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
