import { useState } from 'react'
import { CheckCircle2, Phone, Mail, ArrowRight } from 'lucide-react'

const services = [
  { value: 'service-mdr', label: 'Managed Detection & Response' },
  { value: 'service-ir', label: 'Incident Response' },
  { value: 'service-cloud', label: 'Cloud Security' },
  { value: 'service-pentest', label: 'Penetration Testing' },
  { value: 'service-compliance', label: 'Compliance Advisory' },
  { value: 'service-vciso', label: 'vCISO Services' },
]

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', company: '', service: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <section id="contact" style={{ padding: '112px 0', backgroundColor: 'var(--cs-bg1)', position: 'relative', overflow: 'hidden' }}>
      <div style={{
        position: 'absolute', top: '50%', left: '50%', transform: 'translate(-50%,-50%)',
        width: 700, height: 700, borderRadius: '50%', pointerEvents: 'none',
        background: 'radial-gradient(circle, rgba(227,2,32,0.10), transparent 70%)',
        filter: 'blur(60px)',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 64, alignItems: 'flex-start', maxWidth: 1024, margin: '0 auto' }} className="contact-grid">
          {/* Left */}
          <div style={{ paddingTop: 16 }}>
            <p className="section-label"><span style={{ display: 'block', width: 24, height: 1, background: 'var(--primary)' }} />Start Today</p>
            <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: 24, color: 'rgb(var(--cs-tw))', lineHeight: 1.25, letterSpacing: '-0.025em' }}>
              Ready to Secure Your Organization?
            </h2>
            <p style={{ fontSize: '1.125rem', color: 'rgba(var(--cs-tw),0.50)', marginBottom: 40, lineHeight: 1.625 }}>
              Book a free 30-minute security assessment. No obligation. We respond within 2 business hours.
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 16, marginBottom: 48 }}>
              {[
                'Free 30-minute risk assessment',
                'Custom security roadmap delivered',
                'No long-term commitment required',
                'Response guaranteed within 2 hours',
              ].map(item => (
                <div key={item} style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.65)' }}>
                  <div style={{ width: 20, height: 20, borderRadius: '50%', background: 'rgba(227,2,32,0.15)', border: '1px solid rgba(227,2,32,0.25)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                    <CheckCircle2 size={12} color="var(--primary)" />
                  </div>
                  {item}
                </div>
              ))}
            </div>

            <div style={{ border: '1px solid rgba(var(--cs-ts),0.08)', borderRadius: 16, padding: 20, background: 'rgba(var(--cs-ts),0.03)', backdropFilter: 'blur(8px)' }}>
              <p style={{ fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', color: 'rgba(var(--cs-tw),0.30)', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16 }}>Direct Contact</p>
              <a href="tel:18002923732" style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.60)', textDecoration: 'none', marginBottom: 12, transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'rgb(var(--cs-tw))'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(var(--cs-tw),0.60)'}
              >
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(227,2,32,0.10)', border: '1px solid rgba(227,2,32,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Phone size={14} color="var(--primary)" />
                </div>
                1-800-CYBER-SEC
              </a>
              <a href="mailto:soc@cybershield.com" style={{ display: 'flex', alignItems: 'center', gap: 12, fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.60)', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = 'rgb(var(--cs-tw))'}
                onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = 'rgba(var(--cs-tw),0.60)'}
              >
                <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(227,2,32,0.10)', border: '1px solid rgba(227,2,32,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <Mail size={14} color="var(--primary)" />
                </div>
                soc@cybershield.com
              </a>
            </div>
          </div>

          {/* Form */}
          <div style={{ border: '1px solid rgba(var(--cs-ts),0.10)', borderRadius: 24, padding: 36, backdropFilter: 'blur(8px)', backgroundColor: 'var(--cs-bgform)', boxShadow: '0 32px 80px rgba(0,0,0,0.15)' }} className="contact-form">
            {submitted ? (
              <div style={{ textAlign: 'center', padding: '40px 0' }}>
                <CheckCircle2 size={48} color="#22c55e" style={{ margin: '0 auto 16px' }} />
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'rgb(var(--cs-tw))', marginBottom: 8 }}>Request Received!</h3>
                <p style={{ color: 'rgba(var(--cs-tw),0.55)', fontSize: '0.875rem' }}>We'll be in touch within 2 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>
                <div style={{ marginBottom: 4 }}>
                  <h3 style={{ fontSize: '1.25rem', fontWeight: 700, color: 'rgb(var(--cs-tw))', marginBottom: 4 }}>Book Your Free Assessment</h3>
                  <p style={{ color: 'rgba(var(--cs-tw),0.35)', fontSize: '0.875rem' }}>No spam. No obligation. Just expert security advice.</p>
                </div>

                {[
                  { id: 'name', label: 'Full Name *', type: 'text', placeholder: 'Jane Smith', required: true },
                  { id: 'email', label: 'Work Email *', type: 'email', placeholder: 'jane@company.com', required: true },
                  { id: 'company', label: 'Company', type: 'text', placeholder: 'Acme Corporation', required: false },
                ].map(field => (
                  <div key={field.id} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                    <label htmlFor={field.id} style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(var(--cs-tw),0.40)' }}>{field.label}</label>
                    <input
                      id={field.id} type={field.type} placeholder={field.placeholder} required={field.required}
                      className="cs-input"
                      value={form[field.id as keyof typeof form]}
                      onChange={e => setForm(f => ({ ...f, [field.id]: e.target.value }))}
                    />
                  </div>
                ))}

                <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                  <label htmlFor="service" style={{ fontSize: '0.7rem', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'rgba(var(--cs-tw),0.40)' }}>Service Interest</label>
                  <select id="service" className="cs-input"
                    value={form.service}
                    onChange={e => setForm(f => ({ ...f, service: e.target.value }))}
                    style={{ backgroundColor: 'rgba(var(--cs-ts),0.05)', color: 'rgb(var(--cs-tw))' }}
                  >
                    <option value="" style={{ background: 'var(--cs-bgform)' }}>Select a service…</option>
                    {services.map(s => (
                      <option key={s.value} value={s.value} style={{ background: 'var(--cs-bgform)' }}>{s.label}</option>
                    ))}
                  </select>
                </div>

                <button type="submit" className="btn-primary" style={{
                  width: '100%', height: 56, fontSize: '1rem', marginTop: 4,
                  boxShadow: '0 0 25px rgba(227,2,32,0.35)',
                }}>
                  Book My Free Assessment <ArrowRight size={16} style={{ marginLeft: 8 }} />
                </button>

                <p style={{ fontSize: '0.6875rem', color: 'rgba(var(--cs-tw),0.25)', textAlign: 'center', fontFamily: 'var(--app-font-mono)' }}>
                  By submitting you agree to our Privacy Policy. Your data is never sold.
                </p>
              </form>
            )}
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { .contact-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
