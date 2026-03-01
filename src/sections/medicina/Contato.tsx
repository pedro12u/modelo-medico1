'use client'

import { Send, Phone, MapPin, Clock, CheckCircle } from 'lucide-react'
import { useReveal } from '@/hooks/useReveal'
import { useLeadForm } from '@/hooks/useLeadForm'
import { DOCTOR, ESPECIALIDADES_SELECT } from '@/lib/constants'

export default function Contato() {
  const ref = useReveal<HTMLDivElement>()
  const { form, setField, status, isValid, submit } = useLeadForm()

  const inputStyle = {
    width: '100%', padding: '12px 16px', border: '1.5px solid #E2EAF0',
    borderRadius: 6, background: '#F9FAFB', fontFamily: 'var(--font-body)',
    fontSize: 14, color: '#0a1628', outline: 'none', transition: 'border-color 0.2s',
  }

  const onFocus = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    (e.target.style.borderColor = '#2E7EB8')
  const onBlur  = (e: React.FocusEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
    (e.target.style.borderColor = '#E2EAF0')

  return (
    <section id="contato" style={{ padding: '112px 0', background: '#F0F4F8' }}>
      <div style={{ maxWidth: 1152, margin: '0 auto', padding: '0 24px' }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'start' }} className="contato-grid">

          {/* Info */}
          <div ref={ref} className="reveal">
            <span className="section-label">Agendar Consulta</span>
            <h2 className="font-display" style={{ fontSize: 'clamp(1.7rem,3vw,2.3rem)', color: '#0a1628', lineHeight: 1.2, marginBottom: 20 }}>
              Vamos marcar sua consulta.
            </h2>
            <p style={{ fontSize: 15, color: '#3B4A5C', lineHeight: 1.8, marginBottom: 40 }}>
              Preencha o formulário e entraremos em contato em até 2 horas para confirmar o horário. Sem burocracia, sem espera.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 24, marginBottom: 40 }}>
              {[
                { Icon: Phone,  label: 'Telefone / WhatsApp', value: DOCTOR.phone },
                { Icon: MapPin, label: 'Endereço',            value: DOCTOR.address },
                { Icon: Clock,  label: 'Horários',            value: DOCTOR.hours },
              ].map(({ Icon, label, value }) => (
                <div key={label} style={{ display: 'flex', gap: 14, alignItems: 'flex-start' }}>
                  <div style={{ width: 40, height: 40, borderRadius: 8, background: '#fff', border: '1px solid #E2EAF0', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <Icon size={16} color="#2E7EB8" />
                  </div>
                  <div>
                    <p style={{ fontSize: 11, fontWeight: 600, color: '#8A95A5', marginBottom: 3 }}>{label}</p>
                    <p style={{ fontSize: 14, fontWeight: 500, color: '#0a1628' }}>{value}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Map placeholder */}
            <div style={{ height: 180, borderRadius: 12, background: '#E2EAF0', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
              <MapPin size={28} color="#2E7EB8" />
              <p style={{ fontSize: 13, fontWeight: 500, color: '#3B4A5C' }}>{DOCTOR.address}</p>
            </div>
          </div>

          {/* Form */}
          <div style={{ background: '#fff', border: '1px solid #E2EAF0', borderRadius: 16, padding: 32, boxShadow: '0 8px 32px rgba(10,22,40,0.07)' }}>
            {status === 'success' ? (
              <div style={{ textAlign: 'center', padding: '48px 0' }}>
                <div style={{ width: 64, height: 64, borderRadius: '50%', background: '#EDF4FB', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 16px' }}>
                  <CheckCircle size={30} color="#2E7EB8" />
                </div>
                <h3 className="font-display" style={{ fontSize: 20, color: '#0a1628', marginBottom: 12 }}>Recebemos seu contato!</h3>
                <p style={{ fontSize: 14, color: '#8A95A5', lineHeight: 1.65, maxWidth: 280, margin: '0 auto' }}>
                  Nossa equipe vai entrar em contato em até 2 horas para confirmar o horário da sua consulta.
                </p>
              </div>
            ) : (
              <>
                <h3 className="font-display" style={{ fontSize: 18, color: '#0a1628', marginBottom: 24 }}>Preencha seus dados</h3>

                <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                  {/* Nome */}
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#3B4A5C', marginBottom: 6 }}>Nome completo *</label>
                    <input type="text" placeholder="Seu nome" value={form.nome}
                      onChange={e => setField('nome', e.target.value)}
                      style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
                  </div>

                  {/* Telefone */}
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#3B4A5C', marginBottom: 6 }}>WhatsApp / Telefone *</label>
                    <input type="tel" placeholder="(11) 99999-9999" value={form.telefone}
                      onChange={e => setField('telefone', e.target.value)}
                      style={inputStyle} onFocus={onFocus} onBlur={onBlur} />
                  </div>

                  {/* Especialidade */}
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#3B4A5C', marginBottom: 6 }}>Especialidade de interesse</label>
                    <select value={form.especialidade} onChange={e => setField('especialidade', e.target.value)}
                      style={{ ...inputStyle, appearance: 'none' as const }} onFocus={onFocus} onBlur={onBlur}>
                      <option value="">Selecionar especialidade</option>
                      {ESPECIALIDADES_SELECT.map(e => <option key={e} value={e}>{e}</option>)}
                    </select>
                  </div>

                  {/* Mensagem */}
                  <div>
                    <label style={{ display: 'block', fontSize: 12, fontWeight: 600, color: '#3B4A5C', marginBottom: 6 }}>Mensagem (opcional)</label>
                    <textarea placeholder="Conte brevemente o motivo da consulta..." value={form.mensagem}
                      onChange={e => setField('mensagem', e.target.value)} rows={3}
                      style={{ ...inputStyle, resize: 'none' } as React.CSSProperties}
                      onFocus={onFocus} onBlur={onBlur} />
                  </div>

                  <button onClick={submit} disabled={status === 'loading' || !isValid} className="btn-primary"
                    style={{ justifyContent: 'center', marginTop: 8, opacity: !isValid ? 0.5 : 1, cursor: !isValid ? 'not-allowed' : 'pointer' }}>
                    {status === 'loading' ? 'Enviando...' : <><span>Solicitar Agendamento</span><Send size={14} /></>}
                  </button>

                  <p style={{ textAlign: 'center', fontSize: 12, color: '#8A95A5' }}>
                    Seus dados são confidenciais e nunca serão compartilhados.
                  </p>
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .contato-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
