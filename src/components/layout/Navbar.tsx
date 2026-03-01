'use client'
import { useState, useEffect } from 'react'
import { Menu, X } from 'lucide-react'
import { NAV_LINKS, DOCTOR } from '@/lib/constants'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  return (
    <header style={{
      position: 'fixed', top: 0, left: 0, right: 0, zIndex: 100,
      transition: 'all 0.4s ease',
      background: scrolled ? 'rgba(250,250,248,0.95)' : 'transparent',
      backdropFilter: scrolled ? 'blur(16px)' : 'none',
      borderBottom: scrolled ? '1px solid var(--edge)' : '1px solid transparent',
    }}>
      <nav style={{ maxWidth: 1200, margin: '0 auto', padding: '0 40px', height: 72, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>

        {/* Logo */}
        <a href="#" style={{ textDecoration: 'none' }}>
          <p style={{ fontFamily: 'var(--f-display)', fontSize: 17, fontWeight: 400, color: 'var(--ink)', letterSpacing: '0.06em' }}>
            Dr. André Mendes
          </p>
          <span style={{ fontSize: 9, letterSpacing: '0.18em', color: 'var(--accent)', textTransform: 'uppercase', fontFamily: 'var(--f-body)', display: 'block', marginTop: 2 }}>
            Clínica Médica · São Paulo
          </span>
        </a>

        {/* Desktop links — BLUE */}
        <div className="nav-desktop" style={{ display: 'flex', gap: 36, alignItems: 'center' }}>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href}
              style={{ fontFamily: 'var(--f-body)', fontSize: 11, fontWeight: 600, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--accent)', textDecoration: 'none', transition: 'opacity 0.2s' }}
              onMouseEnter={e => (e.currentTarget.style.opacity = '0.65')}
              onMouseLeave={e => (e.currentTarget.style.opacity = '1')}>
              {l.label}
            </a>
          ))}
        </div>

        {/* Desktop right */}
        <div className="nav-desktop" style={{ display: 'flex', gap: 20, alignItems: 'center' }}>
          <a href={DOCTOR.phoneLink}
            style={{ fontFamily: 'var(--f-body)', fontSize: 11, color: 'var(--accent)', textDecoration: 'none', letterSpacing: '0.06em', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--accent)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--fog)')}>
            {DOCTOR.phone}
          </a>
          <a href="#consulta" className="btn btn-dark" style={{ padding: '10px 22px', fontSize: 10 }}>
            Consulta
          </a>
        </div>

        {/* Mobile toggle */}
        <button className="nav-mobile-btn" onClick={() => setOpen(!open)}
          style={{ background: 'none', border: 'none', color: 'var(--ink)', padding: 4, display: 'none' }}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div style={{ background: 'var(--paper)', borderTop: '1px solid var(--edge)', padding: '24px 40px', display: 'flex', flexDirection: 'column', gap: 20 }}>
          {NAV_LINKS.map(l => (
            <a key={l.href} href={l.href} onClick={() => setOpen(false)}
              style={{ fontFamily: 'var(--f-body)', fontSize: 13, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--accent)', textDecoration: 'none', fontWeight: 600 }}>
              {l.label}
            </a>
          ))}
          <a href="#consulta" className="btn btn-dark" style={{ marginTop: 8, alignSelf: 'flex-start' }}>
            Agendar Consulta
          </a>
        </div>
      )}
    </header>
  )
}
