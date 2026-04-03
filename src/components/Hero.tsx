import { useEffect, useRef } from 'react'
import { Shield, Users, Clock, ArrowRight, CheckCircle2 } from 'lucide-react'
import gsap from 'gsap'

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })

      // Badge slides down + fades in
      tl.fromTo('.hero-badge',
        { opacity: 0, y: -20 },
        { opacity: 1, y: 0, duration: 0.6 }
      )
      // Headline words stagger up
      .fromTo('.hero-headline',
        { opacity: 0, y: 60 },
        { opacity: 1, y: 0, duration: 0.8 },
        '-=0.3'
      )
      // Subtext
      .fromTo('.hero-sub',
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.7 },
        '-=0.4'
      )
      // Buttons
      .fromTo('.hero-btns',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.6 },
        '-=0.4'
      )
      // Stats stagger
      .fromTo('.hero-stat',
        { opacity: 0, y: 20 },
        { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 },
        '-=0.3'
      )
      // SOC card slides in from right
      .fromTo('.hero-card',
        { opacity: 0, x: 60, scale: 0.96 },
        { opacity: 1, x: 0, scale: 1, duration: 0.9, ease: 'power2.out' },
        '-=0.8'
      )
      // Floating badges pop in
      .fromTo('.float-badge-left',
        { opacity: 0, x: -24, scale: 0.85 },
        { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' },
        '-=0.3'
      )
      .fromTo('.float-badge-right',
        { opacity: 0, x: 24, scale: 0.85 },
        { opacity: 1, x: 0, scale: 1, duration: 0.5, ease: 'back.out(1.7)' },
        '-=0.3'
      )
      // Scroll indicator fades in last
      .fromTo('.scroll-indicator',
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.2'
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="hero" style={{
      position: 'relative',
      minHeight: '100svh',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      overflow: 'hidden',
      backgroundColor: 'var(--cs-bg1)',
      width: '100%',
    }}>
      {/* Background gradients */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 80% 60% at 60% 40%, var(--cs-hero-grad1), transparent)' }} />
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', background: 'radial-gradient(ellipse 40% 50% at 0% 60%, var(--cs-hero-grad2), transparent)' }} />
      <div style={{
        position: 'absolute', inset: 0, pointerEvents: 'none',
        backgroundImage: 'linear-gradient(to right, rgba(var(--cs-ts),0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(var(--cs-ts),0.04) 1px, transparent 1px)',
        backgroundSize: '56px 56px', opacity: 'var(--cs-grid-opacity)',
      }} />
      <div className="animate-orb" style={{ position: 'absolute', top: '25%', right: '25%', width: 384, height: 384, borderRadius: '50%', background: 'var(--cs-orb-color)', filter: 'blur(120px)', pointerEvents: 'none' }} />
      <div className="animate-orb" style={{ position: 'absolute', bottom: '33%', left: '20%', width: 256, height: 256, borderRadius: '50%', background: 'var(--cs-orb-color)', filter: 'blur(100px)', pointerEvents: 'none', animationDelay: '3s' }} />

      <div className="container" style={{ position: 'relative', zIndex: 10 }}>
        <div className="hero-grid" style={{
          display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem',
          alignItems: 'center',
          paddingTop: 72,
          paddingBottom: 16,
        }}>

          {/* Left */}
          <div>
            <div className="hero-badge animate-glow" style={{
              display: 'inline-flex', alignItems: 'center', gap: 8,
              padding: '5px 12px', borderRadius: 999,
              background: 'rgba(227,2,32,0.12)', border: '1px solid rgba(227,2,32,0.25)',
              color: 'var(--primary)', fontFamily: 'var(--app-font-mono)',
              fontSize: '0.65rem', textTransform: 'uppercase', letterSpacing: '0.1em', marginBottom: 16,
            }}>
              <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: 'var(--primary)', display: 'inline-block', flexShrink: 0 }} />
              Active Threat Defense — 24/7/365
            </div>

            <h1 className="hero-headline" style={{
              fontSize: 'clamp(2rem, 4vw, 3.8rem)', fontWeight: 700,
              color: 'rgb(var(--cs-tw))', lineHeight: 1.06, letterSpacing: '-0.025em', marginBottom: 14,
            }}>
              Reduce Cyber Risk.<br />
              <span className="text-gradient">Respond Faster.</span><br />
              Stay Audit-Ready.
            </h1>

            <p className="hero-sub" style={{ fontSize: '0.95rem', color: 'rgba(var(--cs-tw),0.55)', marginBottom: 22, maxWidth: 500, lineHeight: 1.6 }}>
              CyberShield protects regulated enterprises with 24/7 managed detection,
              expert incident response, and compliance-driven security programs.
            </p>

            <div className="hero-btns" style={{ display: 'flex', gap: 12, marginBottom: 22, flexWrap: 'wrap' }}>
              <a href="#contact">
                <button className="btn-primary" style={{ padding: '0 28px', height: 48, fontSize: '0.9rem', boxShadow: '0 0 30px rgba(227,2,32,0.35)' }}>
                  Book a Free Assessment <ArrowRight size={15} />
                </button>
              </a>
              <button className="btn-outline" style={{ padding: '0 28px', height: 48, fontSize: '0.9rem' }}
                onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}>
                View Our Services
              </button>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 20 }}>
              {[
                { icon: <Users size={15} color="var(--primary)" />, value: '500+',    label: 'Clients Protected' },
                { icon: <Clock size={15} color="var(--primary)" />, value: '< 15m',   label: 'Mean Response Time' },
                { icon: <Shield size={15} color="var(--primary)" />, value: '99.97%', label: 'Detection Rate' },
              ].map(stat => (
                <div key={stat.label} className="hero-stat" style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                  <div style={{ width: 32, height: 32, borderRadius: 8, flexShrink: 0, background: 'rgba(227,2,32,0.10)', border: '1px solid rgba(227,2,32,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>{stat.icon}</div>
                  <div>
                    <div style={{ fontWeight: 700, fontSize: '1rem', color: 'rgb(var(--cs-tw))', lineHeight: 1 }}>{stat.value}</div>
                    <div style={{ fontSize: '0.65rem', color: 'rgba(var(--cs-tw),0.40)', marginTop: 2, fontFamily: 'var(--app-font-mono)' }}>{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right — SOC card */}
          <div className="hero-right" style={{ position: 'relative' }}>
            <div style={{ position: 'absolute', inset: -32, background: 'rgba(227,2,32,0.08)', filter: 'blur(64px)', borderRadius: '50%', pointerEvents: 'none' }} />

            <div className="hero-card" style={{
              position: 'relative', border: '1px solid rgba(var(--cs-ts),0.12)',
              borderRadius: 24, overflow: 'hidden', backdropFilter: 'blur(8px)',
              backgroundColor: 'var(--cs-bgcard)', boxShadow: 'var(--cs-card-shadow)',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 20px', borderBottom: '1px solid rgba(var(--cs-ts),0.08)', background: 'rgba(var(--cs-ts),0.03)' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <div style={{ display: 'flex', gap: 6 }}>
                    {['rgba(239,68,68,0.7)', 'rgba(234,179,8,0.7)', 'rgba(34,197,94,0.7)'].map(c => (
                      <div key={c} style={{ width: 12, height: 12, borderRadius: '50%', background: c }} />
                    ))}
                  </div>
                  <span style={{ fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', color: 'rgba(var(--cs-tw),0.40)', marginLeft: 8 }}>SOC Operations Center</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', color: '#22c55e' }}>
                  <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
                  LIVE
                </div>
              </div>

              <div style={{ padding: 16, display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 10 }}>
                  {[
                    { label: 'Threats Blocked', value: '1,847', color: 'rgb(var(--cs-tw))', sub: 'today' },
                    { label: 'Active Alerts',   value: '0',     color: '#22c55e',           sub: 'all clear' },
                    { label: 'Compliance',      value: '98%',   color: 'var(--primary)',     sub: 'posture score' },
                  ].map(m => (
                    <div key={m.label} style={{ background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.08)', borderRadius: 12, padding: '10px 12px' }}>
                      <div style={{ fontSize: '0.55rem', color: 'rgba(var(--cs-tw),0.40)', fontFamily: 'var(--app-font-mono)', marginBottom: 6, textTransform: 'uppercase', letterSpacing: '0.05em' }}>{m.label}</div>
                      <div style={{ fontSize: '1.25rem', fontWeight: 700, lineHeight: 1, marginBottom: 3, color: m.color }}>{m.value}</div>
                      <div style={{ fontSize: '0.55rem', color: 'rgba(var(--cs-tw),0.30)', fontFamily: 'var(--app-font-mono)' }}>{m.sub}</div>
                    </div>
                  ))}
                </div>

                <div style={{ background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.08)', borderRadius: 12, padding: '10px 14px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
                    <span style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(var(--cs-tw),0.70)' }}>Threat Activity — 24h</span>
                    <span style={{ fontSize: '0.55rem', fontFamily: 'var(--app-font-mono)', color: 'var(--primary)' }}>Live feed</span>
                  </div>
                  <div style={{ display: 'flex', alignItems: 'flex-end', gap: 3, height: 56 }}>
                    {[22,35,18,55,42,28,70,48,32,60,45,38,52,40,30,68,55,42,35,50].map((h, i) => (
                      <div key={i} className="chart-bar" style={{ flex: 1, borderRadius: '2px 2px 0 0', height: `${h}%`, background: h >= 60 ? 'rgba(227,2,32,0.7)' : 'rgba(227,2,32,0.25)' }} />
                    ))}
                  </div>
                </div>

                <div style={{ background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.08)', borderRadius: 12, padding: '10px 14px' }}>
                  <div style={{ fontSize: '0.7rem', fontWeight: 600, color: 'rgba(var(--cs-tw),0.70)', marginBottom: 8 }}>Live Threat Feed</div>
                  {[
                    { type: 'Brute Force',   ip: '185.220.101.42', color: 'var(--primary)' },
                    { type: 'SQL Injection', ip: '94.102.49.190',  color: '#eab308' },
                    { type: 'Auth Anomaly',  ip: '192.168.1.145',  color: '#22c55e' },
                  ].map((t, i) => (
                    <div key={i} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', fontSize: '0.7rem', borderBottom: i < 2 ? '1px solid rgba(var(--cs-ts),0.05)' : 'none', paddingBottom: i < 2 ? 7 : 0, marginBottom: i < 2 ? 7 : 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
                        <div style={{ width: 5, height: 5, borderRadius: '50%', background: t.color, flexShrink: 0 }} />
                        <span style={{ color: 'rgba(var(--cs-tw),0.70)', fontWeight: 500 }}>{t.type}</span>
                      </div>
                      <span style={{ fontFamily: 'var(--app-font-mono)', color: 'rgba(var(--cs-tw),0.35)', fontSize: '0.65rem' }}>{t.ip}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="float-badge-left" style={{ position: 'absolute', left: -32, top: '33%', background: 'var(--cs-bgcard)', border: '1px solid rgba(var(--cs-ts),0.20)', borderRadius: 16, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 30px rgba(0,0,0,0.15)', zIndex: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(227,2,32,0.20)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <Shield size={16} color="var(--primary)" />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgb(var(--cs-tw))' }}>Threat Blocked</div>
                <div style={{ fontSize: '0.6rem', color: 'rgba(var(--cs-tw),0.40)', fontFamily: 'var(--app-font-mono)' }}>Just now · Ransomware</div>
              </div>
            </div>

            <div className="float-badge-right" style={{ position: 'absolute', right: -24, bottom: '25%', background: 'var(--cs-bgcard)', border: '1px solid rgba(34,197,94,0.25)', borderRadius: 16, padding: '12px 16px', display: 'flex', alignItems: 'center', gap: 12, boxShadow: '0 8px 30px rgba(0,0,0,0.15)', zIndex: 10 }}>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: 'rgba(34,197,94,0.15)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                <CheckCircle2 size={16} color="#22c55e" />
              </div>
              <div>
                <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgb(var(--cs-tw))' }}>SOC 2 Compliant</div>
                <div style={{ fontSize: '0.6rem', color: 'rgba(var(--cs-tw),0.40)', fontFamily: 'var(--app-font-mono)' }}>Last audit: 3d ago</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: 32, left: '50%', transform: 'translateX(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
        <div className="scroll-indicator animate-bounce-slow" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontSize: '0.7rem', fontFamily: 'var(--app-font-mono)', textTransform: 'uppercase', letterSpacing: '0.1em', color: 'rgba(var(--cs-tw),0.25)' }}>Scroll</span>
          <div style={{ width: 1, height: 32, background: 'linear-gradient(to bottom, rgba(var(--cs-tw),0.3), transparent)' }} />
        </div>
      </div>

      <style>{`
        /* ── Hero responsive ── */
        .hero-grid {
          grid-template-columns: 1fr 1fr;
          gap: 2.5rem;
          padding-top: 72px;
          padding-bottom: 16px;
        }
        @media (max-width: 1023px) {
          .hero-grid  { grid-template-columns: 1fr !important; padding-top: 88px !important; padding-bottom: 40px !important; }
          .hero-right { display: none !important; }
          .hero-btns  { flex-direction: column !important; }
          .hero-btns a, .hero-btns button { width: 100% !important; justify-content: center !important; }
        }
        /* Floating badge animations */
        .float-badge-left  { animation: float-up   2.4s ease-in-out infinite; }
        .float-badge-right { animation: float-down 2.4s ease-in-out infinite; animation-delay: 1.2s; }
        @keyframes float-up   { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-6px)} }
        @keyframes float-down { 0%,100%{transform:translateY(0)} 50%{transform:translateY(4px)} }
      `}</style>
    </section>
  )
}
