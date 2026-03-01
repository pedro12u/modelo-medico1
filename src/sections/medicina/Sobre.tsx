'use client'
import { useReveal } from '@/hooks/useReveal'
import { DOCTOR, CREDENCIAIS } from '@/lib/constants'

export default function Sobre() {
  const left  = useReveal<HTMLDivElement>()
  const right = useReveal<HTMLDivElement>(0.1)
  return (
    <section id="sobre" style={{ background:'var(--paper)',padding:'140px 0',borderTop:'1px solid var(--edge)' }}>
      <div style={{ maxWidth:1200,margin:'0 auto',padding:'0 40px' }}>

        <div className="sobre-header" style={{ display:'flex',justifyContent:'space-between',alignItems:'flex-end',marginBottom:80,paddingBottom:40,borderBottom:'1px solid var(--edge)' }}>
          <span className="eyebrow">Sobre</span>
          <p className="f-display sobre-headline" style={{ fontSize:'clamp(28px,3.5vw,46px)',fontWeight:300,color:'var(--ink)',letterSpacing:'-0.01em',maxWidth:560,textAlign:'right',lineHeight:1.2 }}>
            Formado para curar.<br/><em style={{ color:'var(--fog)',fontStyle:'italic' }}>Treinado para ouvir.</em>
          </p>
        </div>

        <div className="sobre-grid" style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:80,alignItems:'start' }}>
          <div ref={left} className="reveal" style={{ position:'relative' }}>
            <img src={DOCTOR.officePhoto} alt="Consultório" style={{ width:'100%',height:560,objectFit:'cover',display:'block',filter:'grayscale(10%) brightness(0.95)' }}/>
            <div style={{ position:'absolute',bottom:0,left:0,right:0,height:2,background:'linear-gradient(to right, var(--accent), transparent)' }}/>
          </div>

          <div ref={right} className="reveal">
            <p className="f-display" style={{ fontSize:'clamp(18px,2vw,24px)',fontWeight:300,color:'var(--ink)',lineHeight:1.6,marginBottom:32 }}>
              Doze anos de prática clínica ensinaram o Dr. André que o exame mais importante não cabe em nenhum laudo — é a conversa antes de tudo.
            </p>
            <p style={{ fontSize:14,color:'var(--mist)',lineHeight:1.85,marginBottom:56 }}>
              Formado pela USP e com residência no Hospital das Clínicas de São Paulo, desenvolveu uma prática centrada em diagnóstico preciso e relacionamento de longo prazo com o paciente.
            </p>
            <div style={{ borderTop:'1px solid var(--edge)' }}>
              {CREDENCIAIS.map(({label,value})=>(
                <div key={label} style={{ display:'flex',justifyContent:'space-between',padding:'18px 0',borderBottom:'1px solid var(--edge)',gap:24 }}>
                  <span style={{ fontSize:10,letterSpacing:'0.14em',textTransform:'uppercase',color:'var(--fog)',flexShrink:0 }}>{label}</span>
                  <span style={{ fontSize:13,color:'var(--ink-muted)',textAlign:'right' }}>{value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
