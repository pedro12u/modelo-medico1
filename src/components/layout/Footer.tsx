'use client'
import { NAV_LINKS, DOCTOR } from '@/lib/constants'

export default function Footer() {
  return (
    <footer style={{ background:'var(--section-alt)',borderTop:'1px solid var(--edge)' }}>
      <div style={{ maxWidth:1200,margin:'0 auto',padding:'64px 40px 40px' }}>
        <div className="footer-grid" style={{ display:'grid',gridTemplateColumns:'1.5fr 1fr 1fr',gap:64,marginBottom:64 }}>
          <div>
            <p style={{ fontFamily:'var(--f-display)',fontSize:22,color:'var(--ink)',fontWeight:400,marginBottom:8 }}>Dr. André Mendes</p>
            <p style={{ fontSize:11,color:'var(--fog)',letterSpacing:'0.1em',marginBottom:28 }}>Clínica Médica & Cardiologia Preventiva · {DOCTOR.crm}</p>
            <p style={{ fontSize:13,color:'var(--mist)',lineHeight:1.75,maxWidth:280 }}>Medicina de precisão para quem valoriza o tempo e a saúde. São Paulo.</p>
          </div>
          <div>
            <p style={{ fontSize:10,letterSpacing:'0.16em',textTransform:'uppercase',color:'var(--fog)',marginBottom:24 }}>Navegação</p>
            <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
              {NAV_LINKS.map(l => (
                <a key={l.href} href={l.href} style={{ fontSize:13,color:'var(--mist)',textDecoration:'none',transition:'color 0.2s' }}
                  onMouseEnter={e=>(e.currentTarget.style.color='var(--ink)')}
                  onMouseLeave={e=>(e.currentTarget.style.color='var(--mist)')}>
                  {l.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <p style={{ fontSize:10,letterSpacing:'0.16em',textTransform:'uppercase',color:'var(--fog)',marginBottom:24 }}>Contato</p>
            <div style={{ display:'flex',flexDirection:'column',gap:14 }}>
              {[DOCTOR.phone,DOCTOR.email,DOCTOR.address,DOCTOR.hours].map(v=>(
                <p key={v} style={{ fontSize:12,color:'var(--mist)',lineHeight:1.5 }}>{v}</p>
              ))}
            </div>
          </div>
        </div>
        <div style={{ borderTop:'1px solid var(--edge)',paddingTop:28,display:'flex',justifyContent:'space-between',alignItems:'center',flexWrap:'wrap',gap:12 }}>
          <p style={{ fontSize:11,color:'var(--fog)' }}>© {new Date().getFullYear()} Clínica Mendes. Todos os direitos reservados.</p>
          <a href="https://zastek.com.br" style={{ fontSize:11,color:'var(--fog)',textDecoration:'none',letterSpacing:'0.1em',transition:'color 0.2s' }}
            onMouseEnter={e=>(e.currentTarget.style.color='var(--accent)')}
            onMouseLeave={e=>(e.currentTarget.style.color='var(--fog)')}>
            Zastek Studio
          </a>
        </div>
      </div>
    </footer>
  )
}
