import { Stethoscope, Landmark, Scale, Building, Radio } from 'lucide-react'

const clients = [
  { icon: <Stethoscope size={20} />, name: 'HealthSys Corp' },
  { icon: <Landmark size={20} />,    name: 'FinBank Group' },
  { icon: <Scale size={20} />,       name: 'LexGroup Legal' },
  { icon: <Building size={20} />,    name: 'FedTech' },
  { icon: <Radio size={20} />,       name: 'Meridian Energy' },
]

const badges = ['ISO 27001', 'SOC 2 II', 'PCI DSS', 'HIPAA']

// One row of items (clients + badges) — duplicated for seamless loop
function Row() {
  return (
    <div style={{
      display: 'flex', alignItems: 'center', gap: 48,
      paddingRight: 48, flexShrink: 0,
    }}>
      {clients.map((c, i) => (
        <span key={i} style={{
          display: 'inline-flex', alignItems: 'center', gap: 10,
          fontSize: '1.125rem', fontWeight: 600,
          color: 'rgba(var(--cs-tw),0.25)',
          letterSpacing: '-0.025em', whiteSpace: 'nowrap',
        }}>
          <span style={{ opacity: 0.6, display: 'flex', alignItems: 'center' }}>{c.icon}</span>
          {c.name}
        </span>
      ))}
      <div style={{ display: 'flex', gap: 12 }}>
        {badges.map(b => (
          <span key={b} style={{
            padding: '4px 12px',
            border: '1px solid rgba(var(--cs-ts),0.10)',
            borderRadius: 999,
            fontSize: '0.625rem',
            fontFamily: 'var(--app-font-mono)',
            color: 'rgba(var(--cs-tw),0.35)',
            background: 'rgba(var(--cs-ts),0.03)',
            whiteSpace: 'nowrap',
          }}>{b}</span>
        ))}
      </div>
    </div>
  )
}

export default function Ticker() {
  return (
    <div style={{
      padding: '40px 0',
      borderTop: '1px solid rgba(var(--cs-ts),0.06)',
      borderBottom: '1px solid rgba(var(--cs-ts),0.06)',
      backgroundColor: 'var(--cs-bgticker)',
      overflow: 'hidden',
      position: 'relative',
    }}>
      {/* Fade edges */}
      <div style={{
        position: 'absolute', left: 0, top: 0, width: 96, height: '100%',
        zIndex: 10, pointerEvents: 'none',
        background: 'linear-gradient(to right, var(--cs-bgticker), transparent)',
      }} />
      <div style={{
        position: 'absolute', right: 0, top: 0, width: 96, height: '100%',
        zIndex: 10, pointerEvents: 'none',
        background: 'linear-gradient(to left, var(--cs-bgticker), transparent)',
      }} />

      {/* Scrolling track — two identical rows side by side */}
      <div className="animate-scroll" style={{
        display: 'flex',
        alignItems: 'center',
        width: 'max-content',
        userSelect: 'none',
      }}>
        <Row />
        <Row />
      </div>
    </div>
  )
}
