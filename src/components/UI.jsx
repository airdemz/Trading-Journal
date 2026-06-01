import React from 'react'

export function Card({ children, style }) {
  return (
    <div style={{
      background: 'var(--bg)',
      border: '0.5px solid var(--border)',
      borderRadius: 'var(--radius-lg)',
      padding: '1.25rem',
      marginBottom: '1rem',
      ...style
    }}>
      {children}
    </div>
  )
}

export function SectionLabel({ children }) {
  return (
    <div style={{
      fontSize: 11,
      fontWeight: 500,
      color: 'var(--text2)',
      textTransform: 'uppercase',
      letterSpacing: '.07em',
      marginBottom: 10,
      paddingBottom: 6,
      borderBottom: '0.5px solid var(--border)'
    }}>
      {children}
    </div>
  )
}

export function MetricCard({ label, value, color }) {
  return (
    <div style={{
      background: 'var(--bg2)',
      borderRadius: 'var(--radius)',
      padding: '.75rem 1rem',
    }}>
      <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 4 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 500, color: color || 'var(--text)' }}>{value}</div>
    </div>
  )
}

export function MetricsGrid({ children }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: 'repeat(auto-fit, minmax(120px, 1fr))',
      gap: 8,
      marginBottom: '1rem'
    }}>
      {children}
    </div>
  )
}

export function Grid({ cols = 2, children, gap = 10, style }) {
  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: `repeat(${cols}, 1fr)`,
      gap,
      ...style
    }}>
      {children}
    </div>
  )
}

export function FormGroup({ label, children }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
      <label style={{ fontSize: 12, color: 'var(--text2)' }}>{label}</label>
      {children}
    </div>
  )
}

export function Btn({ children, onClick, variant = 'primary', style, disabled }) {
  const styles = {
    primary: { background: 'var(--text)', color: 'var(--bg)', border: 'none', padding: '9px 20px' },
    outline: { background: 'transparent', color: 'var(--text)', border: '0.5px solid var(--border2)', padding: '7px 14px' },
    danger: { background: 'transparent', color: 'var(--red-text)', border: '0.5px solid var(--red)', padding: '5px 9px' },
    icon: { background: 'transparent', color: 'var(--text2)', border: '0.5px solid var(--border)', padding: '5px 9px' },
  }
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        ...styles[variant],
        borderRadius: 'var(--radius)',
        fontSize: 13,
        fontWeight: variant === 'primary' ? 500 : 400,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.5 : 1,
        transition: 'opacity .15s',
        display: 'inline-flex',
        alignItems: 'center',
        gap: 5,
        ...style
      }}
    >
      {children}
    </button>
  )
}

export function Badge({ children, variant = 'default' }) {
  const styles = {
    default: { background: 'var(--bg2)', color: 'var(--text2)' },
    win: { background: 'var(--green-bg)', color: 'var(--green-text)' },
    loss: { background: 'var(--red-bg)', color: 'var(--red-text)' },
    be: { background: 'var(--blue-bg)', color: 'var(--blue-text)' },
    info: { background: 'var(--blue-bg)', color: 'var(--blue-text)' },
    warn: { background: 'var(--amber-bg)', color: 'var(--amber-text)' },
  }
  return (
    <span style={{
      ...styles[variant],
      display: 'inline-block',
      padding: '2px 8px',
      borderRadius: 4,
      fontSize: 11,
      fontWeight: 500,
    }}>
      {children}
    </span>
  )
}

export function ProgressBar({ value, color = 'var(--green)', height = 6 }) {
  return (
    <div style={{ height, background: 'var(--bg2)', borderRadius: 3, overflow: 'hidden' }}>
      <div style={{ height: '100%', width: `${Math.min(100, value)}%`, background: color, borderRadius: 3, transition: 'width .5s' }} />
    </div>
  )
}

export function Row({ label, value, valueColor }) {
  return (
    <div style={{
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      padding: '8px 0',
      borderBottom: '0.5px solid var(--border)',
      fontSize: 13
    }}>
      <span style={{ color: 'var(--text2)' }}>{label}</span>
      <span style={{ fontWeight: 500, color: valueColor || 'var(--text)' }}>{value}</span>
    </div>
  )
}

export function Modal({ id, title, children, onClose }) {
  return (
    <div
      style={{
        position: 'fixed', inset: 0, background: 'rgba(0,0,0,.45)',
        display: 'flex', alignItems: 'flex-start', justifyContent: 'center',
        paddingTop: '4rem', zIndex: 100
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: 'var(--bg)',
          borderRadius: 'var(--radius-lg)',
          border: '0.5px solid var(--border)',
          padding: '1.25rem',
          width: '100%',
          maxWidth: 480,
          maxHeight: '80vh',
          overflowY: 'auto'
        }}
        onClick={e => e.stopPropagation()}
      >
        <div style={{ fontSize: 15, fontWeight: 500, marginBottom: '1rem', color: 'var(--text)' }}>{title}</div>
        {children}
      </div>
    </div>
  )
}

export function TabBar({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 4, marginBottom: '1rem', flexWrap: 'wrap' }}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            padding: '6px 13px',
            fontSize: 13,
            border: '0.5px solid var(--border)',
            borderRadius: 'var(--radius)',
            background: active === t.id ? 'var(--text)' : 'transparent',
            color: active === t.id ? 'var(--bg)' : 'var(--text2)',
            cursor: 'pointer',
            transition: 'all .15s'
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function SubTabBar({ tabs, active, onChange }) {
  return (
    <div style={{ display: 'flex', gap: 5, marginBottom: '1rem', flexWrap: 'wrap' }}>
      {tabs.map(t => (
        <button
          key={t.id}
          onClick={() => onChange(t.id)}
          style={{
            padding: '5px 12px',
            fontSize: 12,
            border: '0.5px solid var(--border)',
            borderRadius: 'var(--radius)',
            background: active === t.id ? 'var(--bg2)' : 'transparent',
            color: active === t.id ? 'var(--text)' : 'var(--text2)',
            cursor: 'pointer',
          }}
        >
          {t.label}
        </button>
      ))}
    </div>
  )
}

export function Empty({ children }) {
  return (
    <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text2)', fontSize: 14 }}>
      {children || 'Aucune donnée.'}
    </div>
  )
}
