import { Stethoscope, Landmark, Scale, Building, Network, Shield, ChevronRight } from 'lucide-react'

const industries = [
  {
    id: 'healthcare',
    icon: <Stethoscope size={20} />,
    title: 'Healthcare',
    desc: 'Protecting patient data and critical care systems from ransomware.',
    badge: 'HIPAA · HITECH',
  },
  {
    id: 'finance',
    icon: <Landmark size={20} />,
    title: 'Financial Services',
    desc: 'Securing transactions, card data, and customer financial records.',
    badge: 'PCI DSS · SOX',
  },
  {
    id: 'legal',
    icon: <Scale size={20} />,
    title: 'Legal & Professional',
    desc: 'Safeguarding privileged communications and matter-sensitive information.',
    badge: 'ISO 27001 · ABA',
  },
  {
    id: 'gov',
    icon: <Building size={20} />,
    title: 'Government & Defense',
    desc: 'Defending critical national infrastructure and controlled information.',
    badge: 'CMMC · NIST 800-171',
  },
  {
    id: 'infra',
    icon: <Network size={20} />,
    title: 'Critical Infrastructure',
    desc: 'Securing OT, ICS, and SCADA environments against advanced threats.',
    badge: 'NERC CIP · IEC 62443',
  },
]

export default function Industries() {
  return (
    <section id="industries" style={{
      padding: '112px 0', backgroundColor: 'var(--cs-bg2)',
      borderTop: '1px solid rgba(var(--cs-ts),0.06)', borderBottom: '1px solid rgba(var(--cs-ts),0.06)',
    }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p className="section-label"><span style={{ display: 'block', width: 24, height: 1, background: 'var(--primary)' }} />Who We Protect</p>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, color: 'rgb(var(--cs-tw))' }}>We Protect Your Sector</h2>
        </div>

        <div style={{ display: 'flex', overflowX: 'auto', gap: 20, paddingBottom: 24 }} className="hide-scrollbar">
          {industries.map(ind => (
            <a key={ind.id} href="#contact" style={{
              minWidth: 290, flex: 1, borderRadius: 24, padding: 24,
              border: '1px solid rgba(var(--cs-ts),0.08)',
              backgroundColor: 'var(--cs-bgcard)', textDecoration: 'none',
              display: 'block', transition: 'all 0.3s', cursor: 'pointer',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--cs-ts),0.14)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(var(--cs-ts),0.08)'; }}
            >
              <div style={{
                width: 44, height: 44, borderRadius: 12, border: '1px solid rgba(var(--cs-ts),0.10)',
                display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 24,
                background: 'rgba(var(--cs-ts),0.05)', color: 'rgba(var(--cs-tw),0.40)',
                transition: 'all 0.3s',
              }}>
                {ind.icon}
              </div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700, marginBottom: 8, color: 'rgb(var(--cs-tw))', lineHeight: 1.375 }}>{ind.title}</h3>
              <p style={{ fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.40)', marginBottom: 24, lineHeight: 1.625 }}>{ind.desc}</p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{
                  display: 'inline-flex', alignItems: 'center', gap: 8,
                  padding: '6px 12px', background: 'rgba(var(--cs-ts),0.05)',
                  border: '1px solid rgba(var(--cs-ts),0.08)', borderRadius: 8,
                  fontSize: '0.6rem', fontFamily: 'var(--app-font-mono)', color: 'rgba(var(--cs-tw),0.50)',
                }}>
                  <Shield size={12} color="rgba(227,2,32,0.60)" /> {ind.badge}
                </span>
                <ChevronRight size={16} color="rgba(var(--cs-tw),0.20)" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
