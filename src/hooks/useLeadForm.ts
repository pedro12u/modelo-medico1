'use client'
import { useState } from 'react'
import { formatPhone, sleep } from '@/lib/utils'
import type { LeadForm, LeadFormStatus } from '@/types'

const INIT: LeadForm = { nome: '', telefone: '', especialidade: '', mensagem: '' }

export function useLeadForm() {
  const [form, setForm]     = useState<LeadForm>(INIT)
  const [status, setStatus] = useState<LeadFormStatus>('idle')
  const setField = (f: keyof LeadForm, v: string) =>
    setForm(p => ({ ...p, [f]: f === 'telefone' ? formatPhone(v) : v }))
  const isValid = !!(form.nome.trim() && form.telefone.trim())
  const submit  = async () => {
    if (!isValid) return
    setStatus('loading')
    try { await sleep(1200); setStatus('success') }
    catch { setStatus('error') }
  }
  return { form, setField, status, isValid, submit }
}
