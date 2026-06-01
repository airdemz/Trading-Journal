import React, { useState } from 'react'
import { Card, SectionLabel, FormGroup, Grid, Btn, Badge, ProgressBar, Modal, Empty } from '../components/UI'
import { calcPnl, pct, TODAY } from '../lib/state'

export default function Accounts({ state, setState }) {
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ name: '', broker: '', phase: 'Challenge', capital: '', dd: '10', target: '10', color: '#1D9E75' })
  const [trade, setTrade] = useState({ pfId: state.pfs[0]?.id || '', date: TODAY, asset: '', dir: 'LONG', entry: '', exit: '', qty: '1', sl: '', tp: '', result: 'WIN', setup: '' })

  const addPF = () => {
    if (!form.name) return
    setState(s => ({ ...s, pfs: [...s.pfs, { id: Date.now(), ...form, capital: +form.capital || 100000, dd: +form.dd || 10, target: +form.target || 10, trades: [] }] }))
    setShowModal(false)
    setForm({ name: '', broker: '', phase: 'Challenge', capital: '', dd: '10', target: '10', color: '#1D9E75' })
  }

  const deletePF = id => setState(s => ({ ...s, pfs: s.pfs.filter(p => p.id !== id) }))

  const addTrade = () => {
    if (!trade.entry || !trade.exit) return
    const t = { id: Date.now(), ...trade, pnl: calcPnl(trade) }
    setState(s => ({ ...s, pfs: s.pfs.map(p => p.id === +trade.pfId ? { ...p, trades: [t, ...p.trades] } : p) }))
    setTrade(prev => ({ ...prev, asset: '', entry: '', exit: '', sl: '', tp: '', setup: '' }))
  }

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ fontSize: 14, fontWeight: 500 }}>Mes comptes PF</span>
        <Btn onClick={() => setShowModal(true)}>+ Nouveau compte</Btn>
      </div>

      {state.pfs.length === 0 && <Empty>Aucun compte. Créez-en un.</Empty>}
      {state.pfs.map(p => {
        const wins = p.trades.filter(t => t.result === 'WIN').length
        const n = p.trades.length
        const pnl = p.trades.reduce((s, t) => s + t.pnl, 0)
        const prog = pct(Math.max(0, pnl), p.capital * p.target / 100)
        const ddUsed = p.capital ? Math.abs(pnl / p.capital * 100) : 0
        return (
          <div key={p.id} style={{ border: '0.5px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1rem', marginBottom: '.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <div style={{ width: 10, height: 10, borderRadius: '50%', background: p.color }} />
                <span style={{ fontSize: 15, fontWeight: 500 }}>{p.name}</span>
                <Badge>{p.broker}</Badge>
                <Badge variant={p.phase === 'Funded' ? 'win' : 'info'}>{p.phase}</Badge>
              </div>
              <Btn variant="danger" onClick={() => deletePF(p.id)}>✕</Btn>
            </div>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8, marginBottom: 10 }}>
              {[['Capital', `$${(p.capital / 1000).toFixed(0)}K`], ['P&L', `${pnl >= 0 ? '+' : ''}${pnl.toFixed(0)}$`], ['Winrate', `${n ? (wins / n * 100).toFixed(0) : 0}%`], ['Trades', n]].map(([l, v], i) => (
                <div key={i} style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '.6rem .75rem' }}>
                  <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 3 }}>{l}</div>
                  <div style={{ fontSize: 15, fontWeight: 500, color: i === 1 ? (pnl >= 0 ? 'var(--green)' : 'var(--red)') : 'var(--text)' }}>{v}</div>
                </div>
              ))}
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>
              <span>Objectif {p.target}% — {prog.toFixed(0)}%</span>
              <span>DD utilisé: {ddUsed.toFixed(1)}% / {p.dd}% max</span>
            </div>
            <ProgressBar value={prog} color={p.color} />
          </div>
        )
      })}

      <Card style={{ marginTop: '1rem' }}>
        <SectionLabel>Ajouter un trade</SectionLabel>
        <Grid cols={3} style={{ marginBottom: 10 }}>
          <FormGroup label="Compte">
            <select value={trade.pfId} onChange={e => setTrade(p => ({ ...p, pfId: e.target.value }))}>
              {state.pfs.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </FormGroup>
          <FormGroup label="Date"><input type="date" value={trade.date} onChange={e => setTrade(p => ({ ...p, date: e.target.value }))} /></FormGroup>
          <FormGroup label="Actif"><input value={trade.asset} placeholder="CAC40..." onChange={e => setTrade(p => ({ ...p, asset: e.target.value }))} /></FormGroup>
        </Grid>
        <Grid cols={4} style={{ marginBottom: 10 }}>
          <FormGroup label="Direction"><select value={trade.dir} onChange={e => setTrade(p => ({ ...p, dir: e.target.value }))}><option>LONG</option><option>SHORT</option></select></FormGroup>
          <FormGroup label="Entrée"><input type="number" value={trade.entry} step="0.01" onChange={e => setTrade(p => ({ ...p, entry: e.target.value }))} /></FormGroup>
          <FormGroup label="Sortie"><input type="number" value={trade.exit} step="0.01" onChange={e => setTrade(p => ({ ...p, exit: e.target.value }))} /></FormGroup>
          <FormGroup label="Qté"><input type="number" value={trade.qty} step="0.01" onChange={e => setTrade(p => ({ ...p, qty: e.target.value }))} /></FormGroup>
        </Grid>
        <Grid cols={4} style={{ marginBottom: 10 }}>
          <FormGroup label="SL"><input type="number" value={trade.sl} step="0.01" onChange={e => setTrade(p => ({ ...p, sl: e.target.value }))} /></FormGroup>
          <FormGroup label="TP"><input type="number" value={trade.tp} step="0.01" onChange={e => setTrade(p => ({ ...p, tp: e.target.value }))} /></FormGroup>
          <FormGroup label="Résultat"><select value={trade.result} onChange={e => setTrade(p => ({ ...p, result: e.target.value }))}><option>WIN</option><option>LOSS</option><option>BE</option></select></FormGroup>
          <FormGroup label="Setup"><input value={trade.setup} placeholder="CRT..." onChange={e => setTrade(p => ({ ...p, setup: e.target.value }))} /></FormGroup>
        </Grid>
        <Btn onClick={addTrade}>✓ Enregistrer</Btn>
      </Card>

      {showModal && (
        <Modal title="Nouveau compte PF" onClose={() => setShowModal(false)}>
          <FormGroup label="Nom"><input value={form.name} placeholder="FTMO #1..." onChange={e => setForm(p => ({ ...p, name: e.target.value }))} style={{ marginBottom: 10 }} /></FormGroup>
          <Grid cols={2} style={{ marginBottom: 10 }}>
            <FormGroup label="Broker"><input value={form.broker} placeholder="FTMO, MFF..." onChange={e => setForm(p => ({ ...p, broker: e.target.value }))} /></FormGroup>
            <FormGroup label="Phase"><select value={form.phase} onChange={e => setForm(p => ({ ...p, phase: e.target.value }))}><option>Challenge</option><option>Vérification</option><option>Funded</option><option>Perso</option></select></FormGroup>
          </Grid>
          <Grid cols={3} style={{ marginBottom: 10 }}>
            <FormGroup label="Capital ($)"><input type="number" value={form.capital} placeholder="100000" onChange={e => setForm(p => ({ ...p, capital: e.target.value }))} /></FormGroup>
            <FormGroup label="DD max (%)"><input type="number" value={form.dd} onChange={e => setForm(p => ({ ...p, dd: e.target.value }))} /></FormGroup>
            <FormGroup label="Objectif (%)"><input type="number" value={form.target} onChange={e => setForm(p => ({ ...p, target: e.target.value }))} /></FormGroup>
          </Grid>
          <FormGroup label="Couleur" style={{ marginBottom: 10 }}>
            <select value={form.color} onChange={e => setForm(p => ({ ...p, color: e.target.value }))}>
              <option value="#1D9E75">Vert</option><option value="#378ADD">Bleu</option>
              <option value="#7F77DD">Violet</option><option value="#D85A30">Coral</option><option value="#EF9F27">Ambre</option>
            </select>
          </FormGroup>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: '1rem' }}>
            <Btn variant="outline" onClick={() => setShowModal(false)}>Annuler</Btn>
            <Btn onClick={addPF}>Créer</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}
