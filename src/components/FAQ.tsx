import { useState } from 'react'
import { ChevronDown, ArrowRight } from 'lucide-react'

const faqs = [
  {
    q: 'What is Managed Detection & Response (MDR)?',
    a: 'MDR is an outsourced service combining advanced technology with human expertise to monitor your environment 24/7/365, hunt for threats, and respond when attacks are detected — typically in minutes, not hours.',
  },
  {
    q: 'How quickly do you respond to incidents?',
    a: 'We guarantee a mean time to respond of under 15 minutes for critical alerts. For active breaches, our IR team can be fully engaged within 1 hour, on-site within 4 hours for North American locations.',
  },
  {
    q: 'Which compliance frameworks do you support?',
    a: 'We support SOC 2 Type I/II, HIPAA/HITECH, PCI DSS v4, ISO 27001, NIST CSF/800-53, CMMC 2.0, and NERC CIP. All reporting is designed to satisfy auditors for each framework out of the box.',
  },
  {
    q: 'How does the onboarding process work?',
    a: 'Onboarding typically takes 14–30 days. It involves sensor deployment, log ingestion, alert tuning, and establishing communication runbooks. Most clients are fully operational within 3 weeks.',
  },
  {
    q: 'What makes CyberShield different from an in-house SOC?',
    a: 'A 24/7 in-house SOC costs $2M+/year and 12–18 months to staff. CyberShield delivers immediate maturity, elite talent with cross-industry intelligence, and proven playbooks — at a fraction of the cost.',
  },
  {
    q: 'Do you integrate with our existing security tools?',
    a: 'Yes. We ingest telemetry from 300+ commercial tools. We act as the central brain, correlating data from endpoint, network, identity, and cloud to surface complex multi-stage attacks.',
  },
]

export default function FAQ() {
  const [open, setOpen] = useState<number | null>(null)

  return (
    <section id="faq" style={{ padding: '112px 0', backgroundColor: 'var(--cs-bg2)' }}>
      <div className="container" style={{ maxWidth: 768, margin: '0 auto' }}>
        <div style={{ textAlign: 'center', marginBottom: 56 }}>
          <p className="section-label"><span style={{ display: 'block', width: 24, height: 1, background: 'var(--primary)' }} />Got Questions?</p>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, color: 'rgb(var(--cs-tw))' }}>Frequently Asked Questions</h2>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          {faqs.map((faq, i) => (
            <div key={i} style={{
              borderRadius: 16, border: '1px solid rgba(var(--cs-ts),0.08)',
              overflow: 'hidden', transition: 'all 0.2s',
              backgroundColor: open === i ? 'var(--cs-bgfaq)' : 'var(--cs-bgfaq)',
            }}>
              <button
                onClick={() => setOpen(open === i ? null : i)}
                aria-expanded={open === i}
                className="faq-btn"
                style={{
                  width: '100%', textAlign: 'left', display: 'flex',
                  justifyContent: 'space-between', alignItems: 'center',
                  padding: '20px 24px', gap: 16, background: 'none', border: 'none',
                  cursor: 'pointer', fontFamily: 'inherit',
                }}
              >
                <span style={{ fontSize: '1rem', fontWeight: 600, lineHeight: 1.375, color: 'rgba(var(--cs-tw),0.80)' }}>{faq.q}</span>
                <ChevronDown size={16} color="var(--primary)" style={{ flexShrink: 0, transition: 'transform 0.25s', transform: open === i ? 'rotate(180deg)' : 'none' }} />
              </button>
              {open === i && (
                <div style={{ padding: '0 24px 24px' }}>
                  <p style={{ fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.50)', lineHeight: 1.625, marginBottom: 16 }}>{faq.a}</p>
                  <a href="#contact" style={{
                    display: 'inline-flex', alignItems: 'center', fontSize: '0.875rem',
                    fontWeight: 600, color: 'var(--primary)', textDecoration: 'none', transition: 'color 0.2s',
                  }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = '#f87171'}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'var(--primary)'}
                  >
                    Talk to an expert <ArrowRight size={14} style={{ marginLeft: 4 }} />
                  </a>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
