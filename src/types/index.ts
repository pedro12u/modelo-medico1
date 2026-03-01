import type { LucideIcon } from 'lucide-react'

export interface NavLink       { label: string; href: string }
export interface Especialidade { icon: LucideIcon; title: string; text: string }
export interface Diferencial   { number: string; title: string; text: string }
export interface Depoimento    { name: string; role: string; avatar: string; stars: number; text: string }
export interface Credencial    { label: string; value: string }
export interface LeadForm      { nome: string; telefone: string; especialidade: string; mensagem: string }
export type LeadFormStatus     = 'idle' | 'loading' | 'success' | 'error'
