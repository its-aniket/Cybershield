import { useState } from 'react'
import { Eye, Lock, Monitor, Zap, FileText, ArrowRight } from 'lucide-react'

const steps = [
  {
    num: '01', label: 'Assessment', icon: <Eye size={24} color="var(--primary)" />,
    desc: 'We conduct a comprehensive gap assessment covering people, processes, and technology. Output is a risk-ranked remediation roadmap with clear ROI justification.',
    short: 'Identify gaps and prioritize risks.',
  },
  {
    num: '02', label: 'Hardening', icon: <Lock size={24} color="var(--primary)" />,
    desc: 'We deploy security controls, patch critical vulnerabilities, and harden your environment based on the prioritized roadmap from the assessment phase.',
    short: 'Deploy controls and remediate fast.',
  },
  {
    num: '03', label: 'Monitoring', icon: <Monitor size={24} color="var(--primary)" />,
    desc: 'Our SOC provides 24/7 continuous threat detection across your entire environment — endpoints, network, cloud, and identity — with sub-15-minute response SLAs.',
    short: '24/7 continuous threat detection.',
  },
  {
    num: '04', label: 'Response', icon: <Zap size={24} color="var(--primary)" />,
    desc: 'When threats are detected, our IR team immediately contains and eradicates them. We handle everything from isolation to forensics to regulatory notification.',
    short: 'Immediate containment of threats.',
  },
  {
    num: '05', label: 'Reporting', icon: <FileText size={24} color="var(--primary)" />,
    desc: 'Quarterly executive reviews, compliance evidence packages, and board-ready reporting keep your leadership and auditors fully informed and satisfied.',
    short: 'Quarterly reviews for auditors.',
  },
]

export default function Process() {
  const [active, setActive] = useState(0)
  const current = steps[active]

  return (
    <section id="process" style={{ padding: '112px 0', backgroundColor: 'var(--cs-bg1)' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 672, margin: '0 auto 64px' }}>
          <p className="section-label"><span style={{ display: 'block', width: 24, height: 1, background: 'var(--primary)' }} />Our Methodology</p>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: 20, color: 'rgb(var(--cs-tw))' }}>How We Engage</h2>
          <p style={{ fontSize: '1.125rem', color: 'rgba(var(--cs-tw),0.50)' }}>A structured, proven approach to transform your security posture.</p>
        </div>

        {/* Step buttons */}
        <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, position: 'relative', marginBottom: 40 }} className="steps-row">
          <div style={{ position: 'absolute', top: '2.4rem', left: 0, width: '100%', height: 1, background: 'rgba(var(--cs-ts),0.08)', zIndex: 0 }} className="steps-line" />
          {steps.map((step, i) => (
            <button key={step.num} onClick={() => setActive(i)} style={{
              display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center',
              position: 'relative', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit',
              flex: 1,
            }}>
              <div style={{
                width: 72, height: 72, borderRadius: '50%', border: '2px solid',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                fontSize: '1.5rem', fontWeight: 700, marginBottom: 16,
                transition: 'all 0.3s', backgroundColor: 'var(--cs-bg1)',
                ...(i === active
                  ? { borderColor: 'var(--primary)', color: 'var(--primary)', boxShadow: '0 0 30px rgba(227,2,32,0.4)', transform: 'scale(1.1)' }
                  : { borderColor: 'rgba(var(--cs-ts),0.12)', color: 'rgba(var(--cs-tw),0.25)' }),
              }}>
                {step.num}
              </div>
              <h3 style={{ fontSize: '0.875rem', fontWeight: 700, transition: 'color 0.2s', color: i === active ? 'var(--primary)' : 'rgba(var(--cs-tw),0.50)' }}>{step.label}</h3>
              <p style={{ fontSize: '0.75rem', marginTop: 4, maxWidth: 140, lineHeight: 1.375, color: i === active ? 'rgba(var(--cs-tw),0.60)' : 'rgba(var(--cs-tw),0.25)' }}>{step.short}</p>
            </button>
          ))}
        </div>

        {/* Detail card */}
        <div style={{
          border: '1px solid rgba(var(--cs-ts),0.10)', borderRadius: 24,
          padding: '40px', display: 'flex', gap: 32, alignItems: 'flex-start',
          backgroundColor: 'var(--cs-bgcard)',
        }} className="step-detail">
          <div style={{ width: 56, height: 56, borderRadius: 16, background: 'rgba(227,2,32,0.15)', border: '1px solid rgba(227,2,32,0.30)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
            {current.icon}
          </div>
          <div style={{ flexGrow: 1 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 12, marginBottom: 12 }}>
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--app-font-mono)', color: 'rgba(227,2,32,0.70)', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Step {current.num}</span>
              <span style={{ width: 1, height: 12, background: 'rgba(var(--cs-ts),0.15)', display: 'inline-block' }} />
              <span style={{ fontSize: '0.75rem', fontFamily: 'var(--app-font-mono)', color: 'rgba(var(--cs-tw),0.30)' }}>of 05</span>
            </div>
            <h3 style={{ fontSize: '1.5rem', fontWeight: 700, color: 'rgb(var(--cs-tw))', marginBottom: 12 }}>{current.label}</h3>
            <p style={{ color: 'rgba(var(--cs-tw),0.60)', lineHeight: 1.625, marginBottom: 24, maxWidth: 672 }}>{current.desc}</p>
            <a href="#contact">
              <button className="btn-primary" style={{ padding: '0 28px', height: 44, fontSize: '0.875rem', boxShadow: '0 0 20px rgba(227,2,32,0.30)' }}>
                Get started with {current.label} <ArrowRight size={16} style={{ marginLeft: 8 }} />
              </button>
            </a>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 640px) {
          .steps-row { flex-wrap: wrap !important; }
          .steps-line { display: none !important; }
          .step-detail { flex-direction: column !important; }
        }
      `}</style>
    </section>
  )
}
