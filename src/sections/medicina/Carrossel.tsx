'use client'
import { useState, useEffect, useCallback, useRef } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'

const SLIDES = [
  {
    number: '87%',
    label: 'dos diagnósticos corretos',
    text: 'Segundo estudos clínicos, até 87% dos diagnósticos precisos dependem da qualidade da anamnese — a conversa inicial com o médico. Tecnologia e exames complementam. A escuta é insubstituível.',
    tag: 'Diagnóstico',
  },
  {
    number: '2×',
    label: 'mais eficaz com acompanhamento contínuo',
    text: 'Pacientes com acompanhamento médico regular têm o dobro de aderência ao tratamento. Consultas de rotina não são luxo — são o principal fator de prevenção.',
    tag: 'Prevenção',
  },
  {
    number: '40%',
    label: 'das doenças cardíacas são evitáveis',
    text: 'A cardiologia preventiva estima que quatro em cada dez eventos cardiovasculares poderiam ser evitados com controle de pressão, colesterol e estilo de vida. Prevenção começa com informação.',
    tag: 'Cardiologia',
  },
  {
    number: '12',
    label: 'anos de prática clínica ininterrupta',
    text: 'Experiência clínica real não se mede apenas em diplomas. Cada paciente atendido ao longo de doze anos contribuiu para um olhar diagnóstico mais apurado e uma escuta mais precisa.',
    tag: 'Experiência',
  },
  {
    number: '3min',
    label: 'é o tempo médio de consulta no Brasil',
    text: 'Pesquisas indicam que a consulta médica média no Brasil dura menos de 3 minutos. Aqui, a consulta dura o tempo necessário — sem pressa, sem protocolo frio.',
    tag: 'Atendimento',
  },
  {
    number: '1 em 3',
    label: 'brasileiros tem hipertensão não diagnosticada',
    text: 'A hipertensão arterial é chamada de "assassina silenciosa" porque raramente causa sintomas óbvios. Um em cada três brasileiros tem pressão alta e não sabe. O check-up anual muda esse dado.',
    tag: 'Saúde Pública',
  },
]

export default function Carrossel() {
  const [current, setCurrent]   = useState(0)
  const [paused, setPaused]     = useState(false)
  const [animDir, setAnimDir]   = useState<'left'|'right'>('right')
  const [visible, setVisible]   = useState(true)
  const intervalRef             = useRef<ReturnType<typeof setInterval> | null>(null)
  const headerRef               = useReveal<HTMLDivElement>()

  const goTo = useCallback((idx: number, dir: 'left'|'right') => {
    setVisible(false)
    setAnimDir(dir)
    setTimeout(() => {
      setCurrent(idx)
      setVisible(true)
    }, 260)
  }, [])

  const next = useCallback(() => goTo((current + 1) % SLIDES.length, 'right'), [current, goTo])
  const prev = useCallback(() => goTo((current - 1 + SLIDES.length) % SLIDES.length, 'left'), [current, goTo])

  // Auto-advance
  useEffect(() => {
    if (paused) return
    intervalRef.current = setInterval(next, 5000)
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [paused, next])

  const s = SLIDES[current]

  return (
    <section id="carrossel" style={{ background: 'var(--ink)', padding: '140px 0', borderTop: '1px solid #2A2A2A', overflow: 'hidden' }}>
      <div style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px' }}>

        {/* Header */}
        <div ref={headerRef} className="reveal" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 80 }}>
          <div>
            <span className="eyebrow" style={{ display: 'block', marginBottom: 16 }}>Você sabia?</span>
            <h2 className="f-display" style={{ fontSize: 'clamp(28px,3.5vw,46px)', fontWeight: 300, color: 'var(--paper)', lineHeight: 1.15, letterSpacing: '-0.01em' }}>
              Medicina em números.
            </h2>
          </div>
          {/* Prev / Next */}
          <div style={{ display: 'flex', gap: 12 }}>
            {[{ fn: prev, icon: <ArrowLeft size={16}/> }, { fn: next, icon: <ArrowRight size={16}/> }].map(({ fn, icon }, i) => (
              <button key={i} onClick={() => { setPaused(true); fn() }}
                style={{ width: 44, height: 44, borderRadius: '50%', border: '1px solid #3A3A3A', background: 'transparent', color: 'var(--paper)', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s ease' }}
                onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent)'; e.currentTarget.style.borderColor = 'var(--accent)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = '#3A3A3A' }}>
                {icon}
              </button>
            ))}
          </div>
        </div>

        {/* Slide */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          style={{ display: 'grid', gridTemplateColumns: '1fr 1.6fr', gap: 80, alignItems: 'center', minHeight: 280 }}
          className="carrossel-grid">

          {/* Left — big number */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : animDir === 'right' ? 'translateX(-24px)' : 'translateX(24px)',
            transition: 'opacity 0.28s ease, transform 0.28s ease',
          }}>
            <span style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--accent)', display: 'block', marginBottom: 20 }}>
              {s.tag}
            </span>
            <p className="f-display" style={{ fontSize: 'clamp(72px,10vw,120px)', fontWeight: 300, color: 'var(--paper)', lineHeight: 1, letterSpacing: '-0.02em' }}>
              {s.number}
            </p>
            <p style={{ fontSize: 14, color: '#555', marginTop: 12, lineHeight: 1.5, maxWidth: 280 }}>
              {s.label}
            </p>
          </div>

          {/* Right — text */}
          <div style={{
            opacity: visible ? 1 : 0,
            transform: visible ? 'translateX(0)' : animDir === 'right' ? 'translateX(24px)' : 'translateX(-24px)',
            transition: 'opacity 0.28s ease, transform 0.28s ease',
            paddingLeft: 80,
            borderLeft: '1px solid #2A2A2A',
          }} className="carrossel-right">
            <p className="f-display" style={{ fontSize: 'clamp(16px,1.8vw,22px)', fontWeight: 300, color: 'var(--mist)', lineHeight: 1.75, fontStyle: 'italic' }}>
              "{s.text}"
            </p>
          </div>
        </div>

        {/* Progress dots */}
        <div style={{ display: 'flex', gap: 8, marginTop: 64, alignItems: 'center' }}>
          {SLIDES.map((_, i) => (
            <button key={i} onClick={() => { setPaused(true); goTo(i, i > current ? 'right' : 'left') }}
              style={{
                height: 2,
                width: current === i ? 32 : 16,
                border: 'none',
                borderRadius: 2,
                background: current === i ? 'var(--accent)' : '#333',
                transition: 'all 0.3s ease',
                padding: 0,
              }} />
          ))}
          <span style={{ marginLeft: 'auto', fontSize: 11, color: '#444', letterSpacing: '0.1em' }}>
            {String(current + 1).padStart(2, '0')} / {String(SLIDES.length).padStart(2, '0')}
          </span>
        </div>
      </div>

    </section>
  )
}
