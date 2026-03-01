'use client'
import { useReveal } from '@/hooks/useReveal'
import { ESPECIALIDADES } from '@/lib/constants'

export default function Especialidades() {
  const header = useReveal<HTMLDivElement>()
  const grid   = useReveal<HTMLDivElement>(0.08)
  return (
    <section id="especialidades" style={{ background:'var(--section-alt)',padding:'140px 0',borderTop:'1px solid var(--edge)' }}>
      <div style={{ maxWidth:1200,margin:'0 auto',padding:'0 40px' }}>

        <div ref={header} className="reveal" style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:80 }}>
          <div>
            <span className="eyebrow" style={{ display:'block',marginBottom:16 }}>Especialidades</span>
            <h2 className="f-display" style={{ fontSize:'clamp(28px,3.5vw,48px)',fontWeight:300,color:'var(--ink)',lineHeight:1.15,letterSpacing:'-0.01em' }}>
              Cuidado completo,<br/>sem generalização.
            </h2>
          </div>
          <p className="esp-sub" style={{ fontSize:13,color:'var(--fog)',maxWidth:260,textAlign:'right',lineHeight:1.7 }}>
            Cada especialidade tratada com o mesmo rigor diagnóstico.
          </p>
        </div>

        {/* List with BIGGER icons (28px) */}
        <div ref={grid} className="stagger" style={{ borderTop:'1px solid var(--edge)' }}>
          {ESPECIALIDADES.map(({icon:Icon,title,text},i)=>(
            <div key={title} className="esp-row"
              style={{ display:'grid',gridTemplateColumns:'60px 1fr 2fr 52px',gap:32,alignItems:'center',padding:'28px 0',borderBottom:'1px solid var(--edge)',transition:'background 0.2s ease' }}
              onMouseEnter={e=>(e.currentTarget.style.background='rgba(201,169,110,0.04)')}
              onMouseLeave={e=>(e.currentTarget.style.background='transparent')}>
              <span className="f-display" style={{ fontSize:13,color:'var(--edge)',letterSpacing:'0.08em' }}>{String(i+1).padStart(2,'0')}</span>
              <p style={{ fontSize:14,fontWeight:500,color:'var(--ink)',letterSpacing:'0.02em' }}>{title}</p>
              <p className="esp-row-text" style={{ fontSize:13,color:'var(--mist)',lineHeight:1.65 }}>{text}</p>
              <div className="esp-row-icon" style={{ display:'flex',justifyContent:'flex-end' }}>
                {/* Bigger icons: 28px */}
                <Icon size={28} color="var(--accent)" strokeWidth={1.5}/>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
