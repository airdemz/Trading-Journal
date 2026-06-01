import React, { useState } from 'react'
import { useAppState } from './lib/state'
import Dashboard from './pages/Dashboard'
import Accounts from './pages/Accounts'
import Gym from './pages/Gym'
import { Goals, Trso, Coach } from './pages/Other'

const PAGES = [
  { id: 'dashboard', label: '📊 Dashboard' },
  { id: 'accounts', label: '💼 Comptes PF' },
  { id: 'gym', label: '🏋️ Salle' },
  { id: 'trso', label: '💰 Tréso' },
  { id: 'goals', label: '🎯 Objectifs' },
  { id: 'coach', label: '🤖 Coach IA' },
]

export default function App() {
  const [page, setPage] = useState('dashboard')
  const { state, setState, exportData, importData } = useAppState()
  const fileRef = React.useRef(null)

  return (
    <div style={{ minHeight: '100vh', background: 'var(--bg3)' }}>
      {/* Header */}
      <div style={{ background: 'var(--bg)', borderBottom: '0.5px solid var(--border)', padding: '0 1.5rem', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ maxWidth: 1100, margin: '0 auto', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 4, overflowX: 'auto', paddingBottom: 1 }}>
            {PAGES.map(p => (
              <button
                key={p.id}
                onClick={() => setPage(p.id)}
                style={{
                  padding: '14px 14px 13px',
                  fontSize: 13,
                  border: 'none',
                  borderBottom: page === p.id ? '2px solid var(--text)' : '2px solid transparent',
                  background: 'transparent',
                  color: page === p.id ? 'var(--text)' : 'var(--text2)',
                  cursor: 'pointer',
                  fontWeight: page === p.id ? 500 : 400,
                  whiteSpace: 'nowrap',
                  transition: 'all .15s'
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 6, paddingLeft: 12, flexShrink: 0 }}>
            <button
              onClick={exportData}
              title="Exporter les données"
              style={{ fontSize: 12, padding: '6px 10px', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', background: 'transparent', color: 'var(--text2)', cursor: 'pointer' }}
            >
              💾 Export
            </button>
            <button
              onClick={() => fileRef.current?.click()}
              title="Importer les données"
              style={{ fontSize: 12, padding: '6px 10px', border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', background: 'transparent', color: 'var(--text2)', cursor: 'pointer' }}
            >
              📂 Import
            </button>
            <input ref={fileRef} type="file" accept=".json" style={{ display: 'none' }} onChange={e => { if (e.target.files[0]) importData(e.target.files[0]) }} />
          </div>
        </div>
      </div>

      {/* Content */}
      <div style={{ maxWidth: 1100, margin: '0 auto', padding: '1.5rem' }}>
        {page === 'dashboard' && <Dashboard state={state} />}
        {page === 'accounts' && <Accounts state={state} setState={setState} />}
        {page === 'gym' && <Gym state={state} setState={setState} />}
        {page === 'trso' && <Trso state={state} setState={setState} />}
        {page === 'goals' && <Goals state={state} setState={setState} />}
        {page === 'coach' && <Coach state={state} />}
      </div>
    </div>
  )
}
