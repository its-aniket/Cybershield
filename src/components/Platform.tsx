import { Shield, Activity, UserCheck, TriangleAlert, CheckCircle2, Zap, ChevronRight } from 'lucide-react'

export default function Platform() {
  return (
    <section style={{ padding: '112px 0', backgroundColor: 'var(--cs-bg1)', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <div style={{ textAlign: 'center', maxWidth: 672, margin: '0 auto 64px' }}>
          <p className="section-label"><span style={{ display: 'block', width: 24, height: 1, background: 'var(--primary)' }} />Platform Preview</p>
          <h2 style={{ fontSize: 'clamp(2rem,4vw,3rem)', fontWeight: 700, marginBottom: 20, color: 'rgb(var(--cs-tw))' }}>See CyberShield in Action</h2>
          <p style={{ fontSize: '1.125rem', color: 'rgba(var(--cs-tw),0.50)' }}>A unified command center giving your team absolute visibility and control.</p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'row', alignItems: 'center', justifyContent: 'center', gap: 40 }} className="platform-layout">
          {/* Desktop mockup */}
          <div style={{ position: 'relative', width: '100%', maxWidth: 780, flexShrink: 0 }}>
            <div style={{ background: 'rgba(var(--cs-ts),0.15)', borderRadius: '24px 24px 0 0', padding: '12px 12px 0', border: '1px solid rgba(var(--cs-ts),0.12)', borderBottom: 'none', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
              <div style={{ background: 'var(--cs-bg1)', borderRadius: '16px 16px 0 0', border: '1px solid rgba(var(--cs-ts),0.06)', overflow: 'hidden', aspectRatio: '16/10', position: 'relative' }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', fontFamily: 'var(--app-font-sans)', backgroundColor: 'var(--cs-bg1)' }}>
                  {/* Topbar */}
                  <div style={{ height: 44, borderBottom: '1px solid rgba(var(--cs-ts),0.08)', display: 'flex', alignItems: 'center', padding: '0 16px', justifyContent: 'space-between', background: 'rgba(var(--cs-ts),0.04)' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                      <Shield size={16} color="var(--primary)" />
                      <span style={{ fontWeight: 700, fontSize: '0.75rem', color: 'rgba(var(--cs-tw),0.80)' }}>Operations Center</span>
                    </div>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.6rem', fontFamily: 'var(--app-font-mono)', color: '#22c55e' }}>
                      <span className="animate-pulse" style={{ width: 6, height: 6, borderRadius: '50%', background: '#22c55e', display: 'inline-block' }} />
                      All Systems Nominal
                    </span>
                  </div>
                  {/* Content */}
                  <div style={{ flex: 1, padding: 16, display: 'grid', gridTemplateColumns: '2fr 1fr', gap: 16 }}>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12 }}>
                        {[
                          { label: 'Threats Blocked', val: '1,847', color: 'rgb(var(--cs-tw))' },
                          { label: 'Active Alerts', val: '0', color: '#22c55e' },
                          { label: 'Compliance', val: '98%', color: 'var(--primary)' },
                        ].map(m => (
                          <div key={m.label} style={{ background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.08)', padding: 12, borderRadius: 12 }}>
                            <div style={{ fontSize: '0.55rem', color: 'rgba(var(--cs-tw),0.40)', marginBottom: 6, fontFamily: 'var(--app-font-mono)' }}>{m.label}</div>
                            <div style={{ fontSize: '1.25rem', fontWeight: 700, color: m.color }}>{m.val}</div>
                          </div>
                        ))}
                      </div>
                      <div style={{ flex: 1, background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.08)', borderRadius: 12, padding: 12, display: 'flex', flexDirection: 'column' }}>
                        <div style={{ fontSize: '0.65rem', fontWeight: 600, color: 'rgba(var(--cs-tw),0.60)', marginBottom: 12 }}>Network Activity</div>
                        <div style={{ flex: 1, display: 'flex', alignItems: 'flex-end', gap: 3 }}>
                          {[30, 45, 22, 60, 38, 55, 72, 48, 35, 62, 50, 42, 30].map((h, i) => (
                            <div key={i} style={{ flex: 1, borderRadius: '2px 2px 0 0', height: `${h}%`, background: h >= 60 ? 'rgba(227,2,32,0.6)' : 'rgba(227,2,32,0.2)' }} />
                          ))}
                        </div>
                      </div>
                    </div>
                    {/* Live feed */}
                    <div style={{ background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.08)', borderRadius: 12, padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
                      <div style={{ fontSize: '0.65rem', fontWeight: 600, color: 'rgba(var(--cs-tw),0.60)', marginBottom: 4 }}>Live Feed</div>
                      {[1, 2, 3, 4, 5].map(n => (
                        <div key={n} style={{ fontSize: '0.6rem', borderBottom: n < 5 ? '1px solid rgba(var(--cs-ts),0.05)' : 'none', paddingBottom: n < 5 ? 8 : 0 }}>
                          <div style={{ display: 'flex', justifyContent: 'space-between', color: 'rgba(var(--cs-tw),0.35)', marginBottom: 2 }}>
                            <span>Auth Failure</span><span>{n}m</span>
                          </div>
                          <div style={{ fontFamily: 'var(--app-font-mono)', color: 'rgba(227,2,32,0.70)' }}>192.168.{n}.{n * 10}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ height: 14, background: 'rgba(var(--cs-ts),0.15)', borderRadius: '0 0 12px 12px', width: '100%' }} />
            <div style={{ height: 4, background: 'var(--cs-bg1)', borderRadius: '0 0 24px 24px', width: '80%', margin: '0 auto', opacity: 0.4 }} />
          </div>

          {/* Mobile mockup */}
          <div style={{ position: 'relative', width: 260, flexShrink: 0, zIndex: 10, marginTop: 64 }} className="mobile-mockup">
            <div style={{ background: 'rgba(var(--cs-ts),0.15)', borderRadius: 38, padding: 8, border: '1px solid rgba(var(--cs-ts),0.18)', boxShadow: '0 25px 50px rgba(0,0,0,0.25)' }}>
              <div style={{ background: 'var(--cs-bg1)', borderRadius: 30, overflow: 'hidden', aspectRatio: '9/19', position: 'relative', border: '1px solid rgba(var(--cs-ts),0.08)' }}>
                <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', backgroundColor: 'var(--cs-bg1)' }}>
                  <div style={{ height: 48, display: 'flex', alignItems: 'flex-end', justifyContent: 'center', paddingBottom: 10, borderBottom: '1px solid rgba(var(--cs-ts),0.08)' }}>
                    <span style={{ fontWeight: 700, fontSize: '0.875rem', color: 'rgb(var(--cs-tw))' }}>Alerts</span>
                  </div>
                  <div style={{ padding: 14, flex: 1, display: 'flex', flexDirection: 'column', gap: 12, overflowY: 'auto' }}>
                    <button style={{ background: 'rgba(227,2,32,0.10)', border: '1px solid rgba(227,2,32,0.25)', padding: 14, borderRadius: 16, display: 'flex', gap: 12, textAlign: 'left', cursor: 'pointer', width: '100%' }}>
                      <TriangleAlert size={16} color="var(--primary)" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--primary)', marginBottom: 4 }}>Critical Alert</div>
                        <div style={{ fontSize: '0.6875rem', color: 'rgba(var(--cs-tw),0.55)', marginBottom: 8, lineHeight: 1.4 }}>Unusual lateral movement in HR subnet.</div>
                        <div style={{ fontSize: '0.6875rem', fontWeight: 700, background: 'var(--primary)', color: '#fff', padding: '4px 12px', borderRadius: 999, display: 'inline-block' }}>Isolate Host</div>
                      </div>
                    </button>
                    <button style={{ background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.10)', padding: 14, borderRadius: 16, display: 'flex', gap: 12, textAlign: 'left', cursor: 'pointer', width: '100%' }}>
                      <CheckCircle2 size={16} color="#22c55e" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgb(var(--cs-tw))', marginBottom: 4 }}>Weekly Report Ready</div>
                        <div style={{ fontSize: '0.6875rem', color: 'rgba(var(--cs-tw),0.40)', lineHeight: 1.4 }}>SOC 2 compliance summary for Q3.</div>
                      </div>
                    </button>
                    <button style={{ background: 'rgba(var(--cs-ts),0.04)', border: '1px solid rgba(var(--cs-ts),0.10)', padding: 14, borderRadius: 16, display: 'flex', gap: 12, textAlign: 'left', cursor: 'pointer', width: '100%' }}>
                      <Zap size={16} color="#FBBF24" style={{ flexShrink: 0, marginTop: 2 }} />
                      <div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'rgb(var(--cs-tw))', marginBottom: 4 }}>Scan Complete</div>
                        <div style={{ fontSize: '0.6875rem', color: 'rgba(var(--cs-tw),0.40)', lineHeight: 1.4 }}>Zero new vulnerabilities found.</div>
                      </div>
                    </button>
                  </div>
                  <div style={{ height: 56, borderTop: '1px solid rgba(var(--cs-ts),0.08)', display: 'flex', justifyContent: 'space-around', alignItems: 'center', background: 'rgba(var(--cs-ts),0.04)', padding: '0 16px' }}>
                    <Activity size={20} color="rgba(var(--cs-tw),0.30)" />
                    <Shield size={20} color="var(--primary)" />
                    <UserCheck size={20} color="rgba(var(--cs-tw),0.30)" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div style={{ marginTop: 56, textAlign: 'center' }}>
          <button className="btn-outline" style={{ padding: '0 40px', height: 52, fontSize: '1rem' }}>
            Request a Live Demo <ChevronRight size={16} style={{ marginLeft: 8 }} />
          </button>
        </div>
      </div>

      <style>{`
        @media (max-width: 1023px) {
          .platform-layout { flex-direction: column !important; }
          .mobile-mockup { margin-top: 0 !important; margin-left: 0 !important; }
        }
      `}</style>
    </section>
  )
}
