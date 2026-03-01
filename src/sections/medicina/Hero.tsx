'use client'
import { ArrowDownRight } from 'lucide-react'
import { useRevealOnMount } from '@/hooks/useReveal'
import { DOCTOR } from '@/lib/constants'

export default function Hero() {
  const ref = useRevealOnMount<HTMLDivElement>()
  return (
    <section className="hero-section" style={{ position:'relative', minHeight:'100svh', display:'grid', gridTemplateColumns:'1fr 1fr', background:'var(--paper)', overflow:'hidden' }}>

      {/* LEFT — full text column, solid background so text is always readable */}
      <div style={{ display:'flex', flexDirection:'column', justifyContent:'flex-end', padding:'160px 64px 80px', position:'relative', zIndex:2, background:'var(--paper)' }}>

        {/* Top label */}
        <div style={{ position:'absolute', top:100, left:64, display:'flex', alignItems:'center', gap:14 }}>
          <span style={{ display:'block', width:24, height:1, background:'var(--accent)' }}/>
          <span className="eyebrow">São Paulo · Desde 2012</span>
        </div>

        <div ref={ref} className="reveal">
          {/* Decorative number */}
          <p className="f-display" style={{ fontSize:'clamp(72px,9vw,120px)', fontWeight:300, color:'var(--edge)', lineHeight:1, letterSpacing:'-0.02em', marginBottom:-12, userSelect:'none' }}>
            12
          </p>

          {/* Headline */}
          <h1 className="f-display" style={{ fontSize:'clamp(38px,4.8vw,66px)', fontWeight:300, color:'var(--ink)', lineHeight:1.08, letterSpacing:'-0.01em', marginBottom:28 }}>
            Medicina que<br/>
            <em style={{ fontStyle:'italic', color:'var(--accent)' }}>respeita</em> quem<br/>
            você é.
          </h1>

          <p style={{ fontSize:14, color:'var(--mist)', lineHeight:1.8, maxWidth:380, marginBottom:48 }}>
            {DOCTOR.experience} anos tratando pessoas — não apenas diagnósticos. Clínica geral, cardiologia preventiva e muito mais. São Paulo.
          </p>

          <div style={{ display:'flex', gap:14, alignItems:'center', flexWrap:'wrap' }}>
            <a href="#consulta" className="btn btn-dark">Agendar consulta <ArrowDownRight size={14}/></a>
            <a href="#sobre" className="btn btn-ghost">Conheça o Dr. André</a>
          </div>
        </div>

        {/* Stats */}
        <div style={{ display:'flex', gap:40, marginTop:56 }}>
          {[
            { n:`${DOCTOR.patients/1000}k+`, l:'Pacientes' },
            { n:DOCTOR.rating,               l:'Avaliação Google' },
            { n:`${DOCTOR.reviews}`,          l:'Avaliações' },
          ].map(({n,l}) => (
            <div key={l}>
              <p className="f-display" style={{ fontSize:26, fontWeight:300, color:'var(--ink)', lineHeight:1 }}>{n}</p>
              <p style={{ fontSize:10, color:'var(--fog)', letterSpacing:'0.1em', marginTop:4 }}>{l}</p>
            </div>
          ))}
        </div>
      </div>

      {/* RIGHT — photo contained to right half, not bleeding into text */}
      <div className="hero-image" style={{ position:'relative', overflow:'hidden', background:'#EEECEA' }}>
        <img
          src={DOCTOR.photo}
          alt={DOCTOR.name}
          style={{
            width:'100%', height:'100%',
            objectFit:'cover', objectPosition:'center top',
            filter:'grayscale(8%) brightness(0.93)',
            display:'block',
          }}
        />
        {/* Only left-side gradient to blend with left column */}
        <div style={{ position:'absolute', inset:0, background:'linear-gradient(to right, #FAFAF8 0%, transparent 18%)' }}/>

        {/* CRM badge top right */}
        <div style={{ position:'absolute', top:40, right:40, textAlign:'right' }}>
          <p style={{ fontSize:9, letterSpacing:'0.18em', color:'var(--fog)', textTransform:'uppercase' }}>Registro</p>
          <p style={{ fontSize:12, color:'var(--ink-muted)', marginTop:4, letterSpacing:'0.06em' }}>{DOCTOR.crm}</p>
        </div>
      </div>

      {/* Scroll indicator */}
      <div style={{ position:'absolute', bottom:40, left:'50%', transform:'translateX(-50%)', display:'flex', flexDirection:'column', alignItems:'center', gap:8, zIndex:3 }}>
        <div style={{ width:1, height:36, background:'linear-gradient(to bottom, transparent, var(--edge))', animation:'scrollHint 2s ease infinite' }}/>
        <p style={{ fontSize:9, letterSpacing:'0.2em', color:'var(--fog)', textTransform:'uppercase' }}>Scroll</p>
      </div>
    </section>
  )
}
