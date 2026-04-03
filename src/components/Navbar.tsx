import { useState } from 'react'
import { Shield, ChevronDown, Sun, Moon, Menu, X } from 'lucide-react'

interface NavbarProps {
  theme: 'dark' | 'light'
  toggleTheme: () => void
}

const services = [
  { label: 'Managed Detection & Response', href: '#service-mdr' },
  { label: 'Incident Response', href: '#service-ir' },
  { label: 'Cloud Security', href: '#service-cloud' },
  { label: 'Penetration Testing', href: '#service-pentest' },
  { label: 'Compliance Advisory', href: '#service-compliance' },
  { label: 'vCISO Services', href: '#service-vciso' },
]

export default function Navbar({ theme, toggleTheme }: NavbarProps) {
  const [servicesOpen, setServicesOpen] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <nav
      style={{
        position: 'fixed', top: 0, left: 0, right: 0, width: '100%', zIndex: 50,
        padding: '14px 0',
        backgroundColor: 'var(--cs-nav-bg)',
        backdropFilter: 'blur(20px)',
        borderBottom: '1px solid rgba(var(--cs-ts),0.08)',
        boxShadow: 'rgba(0,0,0,0.2) 0px 8px 40px',
        transition: 'all 0.3s',
      }}
    >
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        {/* Logo */}
        <a href="#hero" style={{ display: 'flex', alignItems: 'center', gap: '0.625rem', textDecoration: 'none' }}>
          <div style={{
            width: 36, height: 36, borderRadius: 8,
            background: 'rgba(227,2,32,0.15)', border: '1px solid rgba(227,2,32,0.30)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <Shield size={20} color="var(--primary)" />
          </div>
          <span style={{ fontSize: '1.25rem', fontWeight: 700, color: 'rgb(var(--cs-tw))' }}>CyberShield</span>
        </a>

        {/* Desktop Nav */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 4 }} className="desktop-nav">
          {/* Services dropdown */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setServicesOpen(o => !o)}
              style={{
                display: 'flex', alignItems: 'center', gap: 4,
                fontSize: '0.875rem', fontWeight: 500, padding: '8px 16px',
                borderRadius: 8, border: 'none', cursor: 'pointer',
                background: 'transparent', fontFamily: 'inherit',
                color: 'rgba(var(--cs-tw),0.60)',
                transition: 'all 0.2s',
              }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgb(var(--cs-tw))'; (e.currentTarget as HTMLElement).style.background = 'rgba(var(--cs-ts),0.05)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(var(--cs-tw),0.60)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              Services
              <ChevronDown size={14} style={{ transition: 'transform 0.2s', transform: servicesOpen ? 'rotate(180deg)' : 'none' }} />
            </button>
            {servicesOpen && (
              <div style={{
                position: 'absolute', top: '100%', left: 0, marginTop: 8,
                background: 'var(--cs-bgcard)', border: '1px solid rgba(var(--cs-ts),0.10)',
                borderRadius: 12, padding: '8px 0', minWidth: 260,
                boxShadow: '0 20px 60px rgba(0,0,0,0.4)', zIndex: 100,
              }}>
                {services.map(s => (
                  <a key={s.href} href={s.href}
                    onClick={() => setServicesOpen(false)}
                    style={{
                      display: 'block', padding: '10px 16px',
                      fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.70)',
                      textDecoration: 'none', transition: 'all 0.15s',
                    }}
                    onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgb(var(--cs-tw))'; (e.currentTarget as HTMLElement).style.background = 'rgba(var(--cs-ts),0.05)'; }}
                    onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(var(--cs-tw),0.70)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
                  >{s.label}</a>
                ))}
              </div>
            )}
          </div>
          {['#industries', '#proof', '#process', '#faq'].map((href, i) => (
            <a key={href} href={href} style={{
              fontSize: '0.875rem', fontWeight: 500, padding: '8px 16px',
              borderRadius: 8, textDecoration: 'none',
              color: 'rgba(var(--cs-tw),0.60)', transition: 'all 0.2s',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = 'rgb(var(--cs-tw))'; (e.currentTarget as HTMLElement).style.background = 'rgba(var(--cs-ts),0.05)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'rgba(var(--cs-tw),0.60)'; (e.currentTarget as HTMLElement).style.background = 'transparent'; }}
            >
              {['Industries', 'Case Studies', 'Process', 'FAQ'][i]}
            </a>
          ))}
        </div>

        {/* Right actions */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }} className="desktop-nav">
          {/* Theme toggle */}
          <button
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            style={{
              position: 'relative', display: 'flex', alignItems: 'center',
              width: 64, height: 32, borderRadius: 999,
              border: '1px solid rgba(var(--cs-ts),0.12)',
              background: 'rgba(var(--cs-ts),0.08)',
              cursor: 'pointer', transition: 'all 0.3s',
            }}
          >
            <Sun size={14} color="#FBBF24" style={{ position: 'absolute', left: 6, opacity: theme === 'dark' ? 0.5 : 1 }} />
            <Moon size={14} color="#A5B4FC" style={{ position: 'absolute', right: 6, opacity: theme === 'light' ? 0.5 : 0 }} />
            <div style={{
              position: 'absolute', width: 24, height: 24, borderRadius: '50%',
              background: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center',
              transform: theme === 'dark' ? 'translateX(2px)' : 'translateX(34px)',
              transition: 'transform 0.3s',
              boxShadow: '0 1px 3px rgba(0,0,0,0.2)',
            }}>
              {theme === 'dark'
                ? <Moon size={12} color="#080610" />
                : <Sun size={12} color="#080610" />}
            </div>
          </button>

          <button className="btn-outline" style={{ fontSize: '0.875rem', fontWeight: 600, padding: '8px 16px' }}
            onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
            View Services
          </button>
          <a href="#contact">
            <button className="btn-primary" style={{
              fontSize: '0.875rem', padding: '8px 20px', height: 36,
              boxShadow: '0 0 20px rgba(227,2,32,0.35)',
            }}>
              Book Assessment
            </button>
          </a>
        </div>

        {/* Mobile hamburger */}
        <button
          className="mobile-menu-btn"
          onClick={() => setMobileOpen(o => !o)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'rgb(var(--cs-tw))', padding: 8 }}
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div style={{
          background: 'var(--cs-bgcard)', borderTop: '1px solid rgba(var(--cs-ts),0.08)',
          padding: '1rem',
        }}>
          {[
            { label: 'Services', href: '#services' },
            { label: 'Industries', href: '#industries' },
            { label: 'Case Studies', href: '#proof' },
            { label: 'Process', href: '#process' },
            { label: 'FAQ', href: '#faq' },
            { label: 'Contact', href: '#contact' },
          ].map(item => (
            <a key={item.href} href={item.href}
              onClick={() => setMobileOpen(false)}
              style={{
                display: 'block', padding: '12px 8px',
                fontSize: '0.9rem', fontWeight: 500,
                color: 'rgba(var(--cs-tw),0.70)', textDecoration: 'none',
                borderBottom: '1px solid rgba(var(--cs-ts),0.06)',
              }}
            >{item.label}</a>
          ))}
          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
            <a href="#contact" style={{ flex: 1 }}>
              <button className="btn-primary" style={{ width: '100%', padding: '10px', fontSize: '0.875rem' }}>
                Book Assessment
              </button>
            </a>
            <button onClick={toggleTheme} style={{
              padding: '10px 16px', borderRadius: 8, border: '1px solid rgba(var(--cs-ts),0.15)',
              background: 'transparent', cursor: 'pointer', color: 'rgb(var(--cs-tw))',
            }}>
              {theme === 'dark' ? <Sun size={16} /> : <Moon size={16} />}
            </button>
          </div>
        </div>
      )}

      <style>{`
        @media (min-width: 1024px) { .mobile-menu-btn { display: none !important; } }
        @media (max-width: 1023px) { .desktop-nav { display: none !important; } }
      `}</style>
    </nav>
  )
}
