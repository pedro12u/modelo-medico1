'use client'
import { Send, CheckCircle } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { useLeadForm } from '@/hooks/useLeadForm'
import { DOCTOR, ESPECIALIDADES_SELECT } from '@/lib/constants'

export default function Consulta() {
  const ref = useReveal<HTMLDivElement>()
  const { form, setField, status, isValid, submit } = useLeadForm()
  return (
    <section id="consulta" style={{ background:'var(--paper)',padding:'140px 0',borderTop:'1px solid var(--edge)' }}>
      <div style={{ maxWidth:1200,margin:'0 auto',padding:'0 40px' }}>
        <div className="consulta-grid" style={{ display:'grid',gridTemplateColumns:'1fr 1fr',gap:120,alignItems:'start' }}>

          <div ref={ref} className="reveal">
            <span className="eyebrow" style={{ marginBottom:24,display:'block' }}>Agendar Consulta</span>
            <h2 className="f-display" style={{ fontSize:'clamp(32px,4vw,56px)',fontWeight:300,color:'var(--ink)',lineHeight:1.1,letterSpacing:'-0.01em',marginBottom:32 }}>
              Comece pela<br/><em style={{ color:'var(--accent)',fontStyle:'italic' }}>primeira conversa.</em>
            </h2>
            <p style={{ fontSize:14,color:'var(--mist)',lineHeight:1.85,marginBottom:56,maxWidth:360 }}>
              Preencha ao lado. Entramos em contato em até 2 horas para confirmar o horário que funciona para você.
            </p>
            <div style={{ borderTop:'1px solid var(--edge)' }}>
              {[{l:'Telefone',v:DOCTOR.phone},{l:'E-mail',v:DOCTOR.email},{l:'Endereço',v:DOCTOR.address},{l:'Horários',v:DOCTOR.hours}].map(({l,v})=>(
                <div key={l} style={{ display:'flex',justifyContent:'space-between',gap:24,padding:'18px 0',borderBottom:'1px solid var(--edge)' }}>
                  <span style={{ fontSize:10,letterSpacing:'0.14em',textTransform:'uppercase',color:'var(--fog)',flexShrink:0 }}>{l}</span>
                  <span style={{ fontSize:12,color:'var(--mist)',textAlign:'right',lineHeight:1.5 }}>{v}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            {status==='success' ? (
              <div style={{ paddingTop:48 }}>
                <CheckCircle size={32} color="var(--accent)" style={{ marginBottom:24 }}/>
                <h3 className="f-display" style={{ fontSize:28,color:'var(--ink)',fontWeight:300,marginBottom:16 }}>Mensagem recebida.</h3>
                <p style={{ fontSize:14,color:'var(--mist)',lineHeight:1.75 }}>Entraremos em contato em até 2 horas para confirmar sua consulta.</p>
              </div>
            ) : (
              <div style={{ display:'flex',flexDirection:'column',gap:0 }}>
                {[
                  { label:'Nome completo', key:'nome', type:'text', placeholder:'Seu nome' },
                  { label:'WhatsApp',      key:'telefone', type:'tel', placeholder:'(11) 99999-9999' },
                ].map(({label,key,type,placeholder})=>(
                  <div key={key} style={{ marginBottom:32 }}>
                    <label style={{ fontSize:10,letterSpacing:'0.16em',textTransform:'uppercase',color:'var(--fog)',display:'block',marginBottom:8 }}>{label}</label>
                    <input type={type} placeholder={placeholder} value={form[key as keyof typeof form]}
                      onChange={e=>setField(key as keyof typeof form, e.target.value)}
                      className="field"/>
                  </div>
                ))}
                <div style={{ marginBottom:32 }}>
                  <label style={{ fontSize:10,letterSpacing:'0.16em',textTransform:'uppercase',color:'var(--fog)',display:'block',marginBottom:8 }}>Especialidade</label>
                  <select value={form.especialidade} onChange={e=>setField('especialidade',e.target.value)} className="field-select">
                    <option value="">Selecionar</option>
                    {ESPECIALIDADES_SELECT.map(o=><option key={o} value={o}>{o}</option>)}
                  </select>
                </div>
                <div style={{ marginBottom:48 }}>
                  <label style={{ fontSize:10,letterSpacing:'0.16em',textTransform:'uppercase',color:'var(--fog)',display:'block',marginBottom:8 }}>Mensagem (opcional)</label>
                  <textarea placeholder="Motivo da consulta..." value={form.mensagem} onChange={e=>setField('mensagem',e.target.value)} rows={3} className="field" style={{ resize:'none' }}/>
                </div>
                <button onClick={submit} disabled={status==='loading'||!isValid} className="btn btn-dark"
                  style={{ alignSelf:'flex-start',opacity:!isValid?0.3:1 }}>
                  {status==='loading'?'Enviando...':<>Solicitar consulta <Send size={13}/></>}
                </button>
                <p style={{ fontSize:11,color:'var(--fog)',marginTop:20,letterSpacing:'0.06em' }}>Dados confidenciais. Nunca compartilhados.</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
