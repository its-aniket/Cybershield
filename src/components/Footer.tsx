import { Shield, Building, Phone, Mail } from 'lucide-react'

const serviceLinks = [
  { label: 'Managed Detection & Response', href: '#service-mdr' },
  { label: 'Incident Response', href: '#service-ir' },
  { label: 'Cloud Security', href: '#service-cloud' },
  { label: 'Penetration Testing', href: '#service-pentest' },
  { label: 'Compliance Advisory', href: '#service-compliance' },
  { label: 'vCISO Services', href: '#service-vciso' },
]

const companyLinks = [
  { label: 'About Us', href: '#hero' },
  { label: 'Case Studies', href: '#proof' },
  { label: 'Industries', href: '#industries' },
  { label: 'Process', href: '#process' },
  { label: 'FAQ', href: '#faq' },
  { label: 'Contact Us', href: '#contact' },
]

const certs = ['SOC 2 TYPE II', 'ISO 27001', 'CREST', 'PCI DSS', 'HIPAA']

export default function Footer() {
  return (
    <footer style={{ borderTop: '1px solid rgba(255,255,255,0.08)', paddingTop: 80, paddingBottom: 40, backgroundColor: 'var(--cs-bgfooter)' }}>
      <div className="container">
        <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr 1fr 1fr', gap: 48, marginBottom: 64 }} className="footer-grid">
          {/* Brand */}
          <div>
            <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 24, textDecoration: 'none', width: 'fit-content' }}>
              <div style={{ width: 36, height: 36, borderRadius: 8, background: 'rgba(227,2,32,0.15)', border: '1px solid rgba(227,2,32,0.30)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <Shield size={20} color="var(--primary)" />
              </div>
              <span style={{ fontSize: '1.25rem', fontWeight: 700, color: '#fff' }}>CyberShield</span>
            </a>
            <p style={{ color: 'rgba(255,255,255,0.40)', fontSize: '0.875rem', lineHeight: 1.625, marginBottom: 28, maxWidth: 360 }}>
              Enterprise-grade managed security and incident response for regulated industries. Protecting 500+ organizations worldwide.
            </p>
            <div style={{ display: 'flex', gap: 12 }}>
              {[
                { label: 'in', href: 'https://linkedin.com/', ariaLabel: 'LinkedIn' },
                { label: '𝕏', href: 'https://x.com/', ariaLabel: 'X' },
              ].map(s => (
                <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.ariaLabel} style={{
                  width: 36, height: 36, borderRadius: 8, background: 'rgba(255,255,255,0.05)',
                  border: '1px solid rgba(255,255,255,0.10)', display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: 'rgba(255,255,255,0.60)', textDecoration: 'none',
                  fontSize: '0.875rem', fontWeight: 700, transition: 'all 0.2s',
                }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(227,2,32,0.20)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(227,2,32,0.30)'; (e.currentTarget as HTMLElement).style.color = '#fff'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(255,255,255,0.05)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.10)'; (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.60)'; }}
                >{s.label}</a>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 style={{ fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.30)', marginBottom: 20 }}>Services</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {serviceLinks.map(l => (
                <li key={l.href}>
                  <a href={l.href} style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.50)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'var(--primary)'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.50)'}
                  >{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 style={{ fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.30)', marginBottom: 20 }}>Company</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 12 }}>
              {companyLinks.map(l => (
                <li key={l.href}>
                  <a href={l.href} style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.50)', textDecoration: 'none', fontWeight: 500, transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.50)'}
                  >{l.label}</a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 style={{ fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(255,255,255,0.30)', marginBottom: 20 }}>Contact</h4>
            <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: 16 }}>
              <li style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: '0.875rem', color: 'rgba(255,255,255,0.40)' }}>
                <Building size={16} color="rgba(227,2,32,0.60)" style={{ flexShrink: 0, marginTop: 2 }} />
                100 Security Plaza, NY 10001
              </li>
              <li>
                <a href="tel:18002923732" style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: '0.875rem', color: 'rgba(255,255,255,0.40)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.40)'}
                >
                  <Phone size={16} color="rgba(227,2,32,0.60)" style={{ flexShrink: 0, marginTop: 2 }} />
                  1-800-CYBER-SEC
                </a>
              </li>
              <li>
                <a href="mailto:contact@cybershield.com" style={{ display: 'flex', alignItems: 'flex-start', gap: 12, fontSize: '0.875rem', color: 'rgba(255,255,255,0.40)', textDecoration: 'none', transition: 'color 0.2s' }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#fff'}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.40)'}
                >
                  <Mail size={16} color="rgba(227,2,32,0.60)" style={{ flexShrink: 0, marginTop: 2 }} />
                  contact@cybershield.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div style={{ borderTop: '1px solid rgba(255,255,255,0.06)', paddingTop: 32, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 20 }}>
          <p style={{ color: 'rgba(255,255,255,0.30)', fontSize: '0.875rem' }}>© 2026 CyberShield Security. All rights reserved.</p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
            {certs.map(c => (
              <div key={c} style={{
                height: 32, padding: '0 12px', background: 'rgba(255,255,255,0.03)',
                border: '1px solid rgba(255,255,255,0.08)', borderRadius: 4,
                display: 'flex', alignItems: 'center', fontSize: '0.6rem',
                fontFamily: 'var(--app-font-mono)', color: 'rgba(255,255,255,0.30)',
                cursor: 'default', transition: 'all 0.2s',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.60)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(255,255,255,0.30)'; (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.08)'; }}
              >{c}</div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { .footer-grid { grid-template-columns: 1fr 1fr !important; } }
        @media (max-width: 640px)  { .footer-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </footer>
  )
}
