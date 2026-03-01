import { Stethoscope, Heart, Brain, FlaskConical, Bone, Baby, Eye, Smile } from 'lucide-react'
import type { NavLink, Especialidade, Diferencial, Depoimento, Credencial } from '@/types'

export const NAV_LINKS: NavLink[] = [
  { label: 'Sobre',          href: '#sobre' },
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Método',         href: '#metodo' },
  { label: 'Pacientes',      href: '#pacientes' },
  { label: 'Consulta',       href: '#consulta' },
]

export const DOCTOR = {
  name:        'Dr. André Mendes',
  title:       'Clínica Médica & Cardiologia Preventiva',
  crm:         'CRM 123456 / SP',
  phone:       '(11) 9 9999-9999',
  phoneLink:   'tel:+5511999999999',
  email:       'contato@clinicamendes.com.br',
  address:     'Av. Paulista, 1578 — Bela Vista, São Paulo',
  hours:       'Seg–Sex 08–18h · Sáb 08–12h',
  experience:  12,
  patients:    4000,
  rating:      '4.9',
  reviews:     340,
  photo:       'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=800&q=85&auto=format&fit=crop',
  officePhoto: 'https://images.unsplash.com/photo-1631217868264-e5b90bb7e133?w=900&q=85&auto=format&fit=crop',
}

export const CREDENCIAIS: Credencial[] = [
  { label: 'Formação',        value: 'Medicina — USP, 2008' },
  { label: 'Residência',      value: 'Hospital das Clínicas SP' },
  { label: 'Especialização',  value: 'Cardiologia Preventiva · SBMEV' },
  { label: 'Registro',        value: DOCTOR.crm },
]

export const ESPECIALIDADES: Especialidade[] = [
  { icon: Stethoscope, title: 'Clínica Geral',              text: 'Atenção integral para adultos. Do check-up anual ao acompanhamento de condições crônicas — com a mesma atenção em cada consulta.' },
  { icon: Heart,       title: 'Cardiologia Preventiva',     text: 'Avaliação cardiovascular completa. Identificamos riscos antes que se tornem problemas.' },
  { icon: Brain,       title: 'Saúde Mental Integrada',     text: 'Corpo e mente tratados em conjunto. Encaminhamentos assertivos quando necessário.' },
  { icon: FlaskConical,title: 'Medicina Laboratorial',      text: 'Exames interpretados em contexto — não apenas marcados como normais ou alterados.' },
  { icon: Bone,        title: 'Ortopedia e Dor Crônica',    text: 'Diagnóstico e tratamento conservador de dores musculoesqueléticas.' },
  { icon: Baby,        title: 'Saúde da Mulher',            text: 'Acompanhamento ginecológico, saúde hormonal e orientação reprodutiva.' },
  { icon: Eye,         title: 'Dermatologia Clínica',       text: 'Avaliação de pele, cabelo e unhas com diagnóstico criterioso.' },
  { icon: Smile,       title: 'Medicina do Estilo de Vida', text: 'Sono, nutrição e movimento como ferramentas terapêuticas — não como clichê.' },
]

export const DIFERENCIAIS: Diferencial[] = [
  { number: '01', title: 'Sem limite de tempo',      text: 'A consulta dura o tempo necessário. Saímos quando todas as dúvidas estão respondidas.' },
  { number: '02', title: 'Pós-consulta acessível',   text: 'Dúvidas surgem depois. Respondemos via mensagem em até 24 horas.' },
  { number: '03', title: 'Prontuário longitudinal',  text: 'Cada consulta parte de onde a última parou. Seu histórico inteiro, em um lugar só.' },
  { number: '04', title: 'Agendamento em 48h',       text: 'Sem semanas de espera. Urgências são tratadas como urgências.' },
]

export const DEPOIMENTOS: Depoimento[] = [
  { name: 'Mariana Costa',   role: 'Arquiteta',  avatar: 'MC', stars: 5, text: 'Dois anos com um problema de tireoide ignorado por outros médicos. Na primeira consulta com o Dr. André, foi identificado e tratado. É diferente quando alguém realmente ouve.' },
  { name: 'Roberto Almeida', role: 'Advogado',   avatar: 'RA', stars: 5, text: 'Saí da consulta de rotina com um plano claro para os próximos seis meses. Nunca havia tido isso antes. A clareza é impressionante.' },
  { name: 'Patrícia Lima',   role: 'Professora', avatar: 'PL', stars: 5, text: 'Três ajustes no tratamento até o resultado certo. Paciência, rigor e disponibilidade. Raridade.' },
]

export const ESPECIALIDADES_SELECT = [
  'Clínica Geral',
  'Cardiologia Preventiva',
  'Saúde Mental',
  'Dermatologia',
  'Medicina Laboratorial',
  'Saúde da Mulher',
  'Medicina do Estilo de Vida',
  'Outro',
]
