import { useEffect, useRef } from 'react'
import { Globe, Clock, Eye, Stethoscope, ChartColumn, Star, ChevronRight } from 'lucide-react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const stats = [
  { icon: <Globe size={20} style={{ color: 'rgba(255,255,255,0.80)' }} />, value: '500+',   label: 'Enterprise Clients',  sub: 'across 18 industries' },
  { icon: <Clock size={20} style={{ color: 'rgba(255,255,255,0.80)' }} />, value: '< 15m',  label: 'Mean Response Time',  sub: 'industry avg: 4+ hours' },
  { icon: <Eye   size={20} style={{ color: 'rgba(255,255,255,0.80)' }} />, value: '99.97%', label: 'Detection Rate',       sub: 'zero-day coverage included' },
]

const caseStudies = [
  {
    id: 'cs-healthcare',
    icon: <Stethoscope size={20} style={{ color: 'rgba(255,255,255,0.80)' }} />,
    sector: 'Healthcare', metric: '47m', metricLabel: 'Containment Time',
    quote: '"Contained active ransomware in 47 minutes, completely restored operations within 4 hours. Zero data exfiltrated."',
    context: 'Major regional hospital network facing catastrophic Ryuk ransomware event across 48 facilities.',
    badge: 'Zero patient data lost',
  },
  {
    id: 'cs-fintech',
    icon: <ChartColumn size={20} style={{ color: 'rgba(255,255,255,0.80)' }} />,
    sector: 'FinTech', metric: '90d', metricLabel: 'To SOC 2 Type II',
    quote: '"Achieved SOC 2 Type II certification in 90 days from engagement start. Zero audit findings."',
    context: 'Series C payment processor needing urgent compliance credentials to close enterprise deals.',
    badge: 'Zero audit findings',
  },
]

export default function Proof() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading
      gsap.fromTo('.proof-heading',
        { opacity: 0, y: 40 },
        { opacity: 1, y: 0, duration: 0.7, ease: 'power3.out',
          scrollTrigger: { trigger: '.proof-heading', start: 'top 88%' } }
      )
      // Stat cards counter + slide
      gsap.fromTo('.proof-stat',
        { opacity: 0, y: 50, scale: 0.92 },
        { opacity: 1, y: 0, scale: 1, duration: 0.6, stagger: 0.12, ease: 'power3.out',
          scrollTrigger: { trigger: '.proof-grid', start: 'top 85%' } }
      )
      // Case study cards
      gsap.fromTo('.cs-card',
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.65, stagger: 0.15, ease: 'power3.out',
          scrollTrigger: { trigger: '.cs-grid', start: 'top 85%' } }
      )
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="proof" className="section-pad" style={{ position: 'relative', overflow: 'hidden' }}>
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(135deg, #B00018, #E30220, #CC001A)' }} />
      <div style={{
        position: 'absolute', inset: 0, opacity: 0.07,
        backgroundImage: 'linear-gradient(to right, #fff 1px, transparent 1px), linear-gradient(#fff 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }} />

      <div className="container" style={{ position: 'relative', zIndex: 10, color: '#fff' }}>
        <div className="proof-heading" style={{ textAlign: 'center', marginBottom: 64 }}>
          <p style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'rgba(255,255,255,0.60)', fontFamily: 'var(--app-font-mono)', fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', marginBottom: 16 }}>
            <span style={{ display: 'block', width: 24, height: 1, background: 'rgba(255,255,255,0.40)' }} /> By The Numbers
          </p>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, color: '#fff' }}>Proven at Scale</h2>
        </div>

        {/* Stats */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 24, marginBottom: 64 }} className="proof-grid">
          {stats.map(s => (
            <div key={s.label} className="proof-stat" style={{
              background: 'rgba(0,0,0,0.15)', backdropFilter: 'blur(8px)',
              border: '1px solid rgba(255,255,255,0.15)', borderRadius: 24,
              padding: 32, textAlign: 'center', transition: 'transform 0.3s, background 0.3s', cursor: 'default',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.25)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.15)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
            >
              <div style={{ width: 48, height: 48, borderRadius: 16, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
                {s.icon}
              </div>
              <div style={{ fontSize: 'clamp(2.5rem,5vw,3.75rem)', fontWeight: 700, color: '#fff', marginBottom: 8, letterSpacing: '-0.025em' }}>{s.value}</div>
              <div style={{ fontSize: '1rem', fontWeight: 600, color: '#fff', marginBottom: 4, opacity: 0.9 }}>{s.label}</div>
              <div style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.50)', fontFamily: 'var(--app-font-mono)' }}>{s.sub}</div>
            </div>
          ))}
        </div>

        {/* Case studies */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 24 }} className="cs-grid">
          {caseStudies.map(cs => (
            <div key={cs.id} id={cs.id} className="cs-card" style={{
              background: 'rgba(0,0,0,0.20)', backdropFilter: 'blur(16px)',
              border: '1px solid rgba(255,255,255,0.15)', borderRadius: 24, padding: 32,
              transition: 'transform 0.3s, background 0.3s', cursor: 'pointer',
            }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.30)'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-4px)'; }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.background = 'rgba(0,0,0,0.20)'; (e.currentTarget as HTMLElement).style.transform = 'none'; }}
            >
              <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 24 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ width: 40, height: 40, borderRadius: 12, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {cs.icon}
                  </div>
                  <div>
                    <div style={{ fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', color: 'rgba(255,255,255,0.50)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>Case Study</div>
                    <div style={{ fontSize: '0.875rem', fontWeight: 700, color: '#fff' }}>{cs.sector}</div>
                  </div>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <div style={{ fontSize: '1.875rem', fontWeight: 700, color: '#fff', letterSpacing: '-0.025em' }}>{cs.metric}</div>
                  <div style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.50)', fontFamily: 'var(--app-font-mono)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>{cs.metricLabel}</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 2, marginBottom: 16 }}>
                {[...Array(5)].map((_, i) => <Star key={i} size={14} fill="#FBBF24" color="#FBBF24" />)}
              </div>
              <p style={{ fontSize: '1rem', fontWeight: 500, color: '#fff', lineHeight: 1.625, marginBottom: 16, opacity: 0.9 }}>{cs.quote}</p>
              <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.50)', marginBottom: 24, lineHeight: 1.625 }}>{cs.context}</p>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <span style={{ fontSize: '0.75rem', fontFamily: 'var(--app-font-mono)', fontWeight: 600, background: 'rgba(255,255,255,0.10)', border: '1px solid rgba(255,255,255,0.15)', padding: '6px 12px', borderRadius: 999, color: '#fff' }}>{cs.badge}</span>
                <span style={{ fontSize: '0.875rem', fontWeight: 600, color: 'rgba(255,255,255,0.60)', display: 'flex', alignItems: 'center', gap: 4 }}>
                  Read full story <ChevronRight size={16} />
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .proof-grid { grid-template-columns: 1fr !important; }
          .cs-grid    { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </section>
  )
}
