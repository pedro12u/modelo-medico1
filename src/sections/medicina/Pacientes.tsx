'use client'
import { useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { DEPOIMENTOS } from '@/lib/constants'

export default function Pacientes() {
  const [active, setActive] = useState(0)
  const ref = useReveal<HTMLDivElement>()
  const d = DEPOIMENTOS[active]
  return (
    <section id="pacientes" style={{ background:'var(--section-alt)',padding:'140px 0',borderTop:'1px solid var(--edge)' }}>
      <div style={{ maxWidth:1200,margin:'0 auto',padding:'0 40px' }}>

        <div className="pac-header" style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:80 }}>
          <span className="eyebrow">Pacientes</span>
          <p style={{ fontSize:12,color:'var(--fog)',letterSpacing:'0.08em' }}>{DEPOIMENTOS.length} depoimentos selecionados</p>
        </div>

        <div ref={ref} className="reveal pac-body" style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'start' }}>
          <div>
            <p className="f-display" style={{ fontSize:'clamp(18px,2.2vw,28px)',fontWeight:300,color:'var(--ink)',lineHeight:1.65,marginBottom:48,fontStyle:'italic' }}>
              "{d.text}"
            </p>
            <div style={{ display:'flex',alignItems:'center',gap:16 }}>
              <div style={{ width:32,height:32,borderRadius:'50%',background:'var(--edge)',display:'flex',alignItems:'center',justifyContent:'center',fontSize:11,color:'var(--ink)',fontFamily:'var(--f-body)',flexShrink:0 }}>{d.avatar}</div>
              <div>
                <p style={{ fontSize:13,color:'var(--ink)',fontWeight:500 }}>{d.name}</p>
                <p style={{ fontSize:11,color:'var(--fog)',marginTop:2,letterSpacing:'0.06em' }}>{d.role}</p>
              </div>
            </div>
          </div>

          <div className="pac-nav" style={{ borderLeft:'1px solid var(--edge)',paddingLeft:80 }}>
            {DEPOIMENTOS.map((dep,i)=>(
              <button key={dep.name} onClick={()=>setActive(i)}
                style={{ width:'100%',background:'none',border:'none',padding:'24px 0',borderBottom:'1px solid var(--edge)',display:'flex',justifyContent:'space-between',alignItems:'center',transition:'opacity 0.2s',opacity:active===i?1:0.35 }}
                onMouseEnter={e=>{ if(active!==i)(e.currentTarget.style.opacity='0.7') }}
                onMouseLeave={e=>{ if(active!==i)(e.currentTarget.style.opacity='0.35') }}>
                <div style={{ textAlign:'left' }}>
                  <p style={{ fontSize:13,color:active===i?'var(--ink)':'var(--mist)',fontWeight:active===i?500:400,transition:'color 0.2s' }}>{dep.name}</p>
                  <p style={{ fontSize:11,color:'var(--fog)',marginTop:3,letterSpacing:'0.06em' }}>{dep.role}</p>
                </div>
                {active===i && <ArrowRight size={14} color="var(--accent)"/>}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
