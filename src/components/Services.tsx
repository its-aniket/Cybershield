import { useEffect, useRef } from 'react'
import { Shield, TriangleAlert, Cloud, Terminal, FileText, UserCheck, ArrowRight, CheckCircle2 } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const services = [
  { id: 'service-mdr', icon: <Shield size={20} />, title: 'Managed Detection & Response', desc: 'Round-the-clock SOC coverage with elite analysts and automated threat hunting.', features: ['24/7/365 SOC monitoring', '< 15 min mean response', 'Threat hunting & triage', 'Executive reporting portal'], cta: 'Explore MDR', featured: true },
  { id: 'service-ir', icon: <TriangleAlert size={20} />, title: 'Incident Response', desc: 'Forensic-led breach containment and recovery by seasoned responders.', features: ['On-site & remote IR', 'Root cause analysis', 'Evidence preservation', 'Regulatory notification'], cta: 'Request Retainer', badge: 'AI-Powered' },
  { id: 'service-cloud', icon: <Cloud size={20} />, title: 'Cloud Security', desc: 'Continuous posture management and threat detection for AWS, Azure, and GCP.', features: ['CSPM & CWPP coverage', 'Misconfiguration alerts', 'IAM governance reviews', 'Container security'], cta: 'Secure Your Cloud', badge: 'AI-Powered' },
  { id: 'service-pentest', icon: <Terminal size={20} />, title: 'Penetration Testing', desc: 'Adversarial simulation to find exploitable weaknesses before threat actors do.', features: ['Red, purple & blue teams', 'Web & API testing', 'Social engineering', 'Board-ready reporting'], cta: 'Schedule Assessment' },
  { id: 'service-compliance', icon: <FileText size={20} />, title: 'Compliance Advisory', desc: 'End-to-end readiness for HIPAA, PCI DSS, SOC 2, and ISO 27001 audits.', features: ['Gap assessments', 'Policy & control writing', 'Audit readiness coaching', 'Ongoing advisory'], cta: 'Map Your Compliance' },
  { id: 'service-vciso', icon: <UserCheck size={20} />, title: 'vCISO Services', desc: 'Executive-level security leadership on a fractional basis.', features: ['Security roadmapping', 'Board-level reporting', 'Vendor risk management', 'Regulatory liaison'], cta: 'Talk to a vCISO' },
]

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header fades up
      gsap.fromTo('.svc-header',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: '.svc-header', start: 'top 88%' } }
      )
      // Cards stagger in
      gsap.fromTo('.service-card-wrap',
        { opacity: 0, y: 56, scale: 0.96 },
        { opacity: 1, y: 0, scale: 1, duration: 0.65, ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: { trigger: '.services-grid', start: 'top 85%' } }
      )
      // CTA button
      gsap.fromTo('.svc-cta',
        { opacity: 0, y: 24 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power2.out',
          scrollTrigger: { trigger: '.svc-cta', start: 'top 92%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="services" className="section-pad" style={{ backgroundColor: 'var(--cs-bg2)', position: 'relative' }}>
      <div className="container">
        <div className="svc-header" style={{ marginBottom: 64, maxWidth: 672 }}>
          <p className="section-label"><span style={{ display: 'block', width: 24, height: 1, background: 'var(--primary)' }} />What We Do</p>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: 20, color: 'rgb(var(--cs-tw))', lineHeight: 1.25 }}>
            Comprehensive Security Services
          </h2>
          <p style={{ fontSize: '1.125rem', color: 'rgba(var(--cs-tw),0.50)', lineHeight: 1.625 }}>
            From 24/7 monitoring to compliance advisory — everything your security program needs.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 20 }} className="services-grid">
          {services.map(svc => (
            <div key={svc.id} id={svc.id} style={{ position: 'relative', height: '100%' }} className="service-card-wrap">
              {svc.featured && (
                <div style={{ position: 'absolute', inset: -1, borderRadius: 24, background: 'linear-gradient(135deg, rgba(227,2,32,0.4), rgba(227,2,32,0.1), transparent)', opacity: 0.6, filter: 'blur(4px)', pointerEvents: 'none' }} />
              )}
              <div style={{
                position: 'relative', height: '100%', borderRadius: 24,
                border: `1px solid ${svc.featured ? 'rgba(227,2,32,0.30)' : 'rgba(var(--cs-ts),0.08)'}`,
                padding: 28, display: 'flex', flexDirection: 'column',
                transition: 'transform 0.3s, box-shadow 0.3s', cursor: 'default',
                backgroundColor: svc.featured ? 'var(--cs-bghighlight)' : 'var(--cs-bgcard)',
              }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.transform = 'translateY(-6px)'; (e.currentTarget as HTMLElement).style.boxShadow = '0 20px 60px rgba(0,0,0,0.3)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.transform = 'none'; (e.currentTarget as HTMLElement).style.boxShadow = 'none'; }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 24 }}>
                  <div style={{ width: 48, height: 48, borderRadius: 12, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid', ...(svc.featured ? { background: 'rgba(227,2,32,0.20)', borderColor: 'rgba(227,2,32,0.35)', color: 'var(--primary)' } : { background: 'rgba(var(--cs-ts),0.05)', borderColor: 'rgba(var(--cs-ts),0.10)', color: 'rgba(var(--cs-tw),0.60)' }) }}>
                    {svc.icon}
                  </div>
                  {svc.badge && (
                    <span style={{ fontSize: '0.6rem', fontFamily: 'var(--app-font-mono)', padding: '4px 10px', background: 'rgba(227,2,32,0.10)', border: '1px solid rgba(227,2,32,0.25)', borderRadius: 999, color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
                      <span className="animate-pulse" style={{ width: 4, height: 4, borderRadius: '50%', background: 'var(--primary)', display: 'inline-block' }} />
                      {svc.badge}
                    </span>
                  )}
                </div>
                <h3 style={{ fontSize: '1.25rem', fontWeight: 700, marginBottom: 10, color: 'rgb(var(--cs-tw))', lineHeight: 1.375 }}>{svc.title}</h3>
                <p style={{ fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.45)', lineHeight: 1.625, marginBottom: 20 }}>{svc.desc}</p>
                <ul style={{ display: 'flex', flexDirection: 'column', gap: 8, marginBottom: 24, flexGrow: 1 }}>
                  {svc.features.map(f => (
                    <li key={f} style={{ display: 'flex', alignItems: 'center', gap: 10, fontSize: '0.875rem', color: 'rgba(var(--cs-tw),0.55)' }}>
                      <CheckCircle2 size={14} color="rgba(227,2,32,0.70)" style={{ flexShrink: 0 }} />{f}
                    </li>
                  ))}
                </ul>
                <a href="#contact" style={{ display: 'flex', alignItems: 'center', fontSize: '0.875rem', fontWeight: 600, color: 'var(--primary)', textDecoration: 'none', paddingTop: 20, borderTop: '1px solid rgba(var(--cs-ts),0.08)', transition: 'color 0.2s, gap 0.2s', gap: 6 }}
                  onMouseEnter={e => { (e.currentTarget as HTMLElement).style.color = '#f87171'; (e.currentTarget as HTMLElement).style.gap = '10px'; }}
                  onMouseLeave={e => { (e.currentTarget as HTMLElement).style.color = 'var(--primary)'; (e.currentTarget as HTMLElement).style.gap = '6px'; }}
                >
                  {svc.cta} <ArrowRight size={16} />
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="svc-cta" style={{ marginTop: 56, textAlign: 'center' }}>
          <a href="#contact">
            <button className="btn-primary" style={{ padding: '0 40px', height: 56, fontSize: '1rem', boxShadow: '0 0 25px rgba(227,2,32,0.30)' }}>
              Book a Free Security Assessment <ArrowRight size={16} style={{ marginLeft: 8 }} />
            </button>
          </a>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) { .services-grid { grid-template-columns: repeat(2,1fr) !important; } }
        @media (max-width: 640px)  { .services-grid { grid-template-columns: 1fr !important; } }
      `}</style>
    </section>
  )
}
