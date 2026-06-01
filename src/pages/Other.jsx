import React, { useState } from 'react'
import { Card, SectionLabel, FormGroup, Grid, Btn, Badge, ProgressBar, SubTabBar, Modal, Empty } from '../components/UI'
import { pct, fmt, TODAY } from '../lib/state'

export function Goals({ state, setState }) {
  const [filter, setFilter] = useState('all')
  const [showModal, setShowModal] = useState(false)
  const [form, setForm] = useState({ title: '', cat: 'fin', current: '', target: '', unit: '', icon: 'coin', deadline: '', desc: '' })

  const catColors = { fin: '#1D9E75', tra: '#7F77DD', gym: '#D85A30', spt: '#378ADD', vie: '#EF9F27' }
  const catLabels = { fin: 'Financier', tra: 'Trading', gym: 'Salle', spt: 'Sport', vie: 'Vie' }
  const catBg = { fin: 'var(--green-bg)', tra: 'var(--purple-bg)', gym: 'var(--coral-bg)', spt: 'var(--blue-bg)', vie: 'var(--amber-bg)' }
  const catText = { fin: 'var(--green-text)', tra: 'var(--purple-text)', gym: 'var(--coral-text)', spt: 'var(--blue-text)', vie: 'var(--amber-text)' }

  const addGoal = () => {
    if (!form.title) return
    setState(s => ({ ...s, goals: [{ id: Date.now(), ...form, current: +form.current || 0, target: +form.target || 100 }, ...s.goals] }))
    setShowModal(false)
    setForm({ title: '', cat: 'fin', current: '', target: '', unit: '', icon: 'coin', deadline: '', desc: '' })
  }

  const editProgress = (id) => {
    const g = state.goals.find(g => g.id === id)
    const val = prompt(`Nouvelle valeur pour "${g.title}" (actuel: ${g.current} ${g.unit}):`)
    if (val === null) return
    const n = +val
    if (!isNaN(n)) setState(s => ({ ...s, goals: s.goals.map(g => g.id === id ? { ...g, current: n } : g) }))
  }

  const filtered = state.goals.filter(g => filter === 'all' || g.cat === filter)

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span style={{ fontSize: 14, fontWeight: 500 }}>Mes objectifs</span>
        <Btn onClick={() => setShowModal(true)}>+ Nouvel objectif</Btn>
      </div>
      <SubTabBar
        tabs={[{ id: 'all', label: 'Tous' }, { id: 'fin', label: 'Financier' }, { id: 'tra', label: 'Trading' }, { id: 'gym', label: 'Salle' }, { id: 'spt', label: 'Sport' }, { id: 'vie', label: 'Vie' }]}
        active={filter}
        onChange={setFilter}
      />
      {filtered.map(g => {
        const p = pct(g.current, g.target)
        const done = p >= 100
        const daysLeft = g.deadline ? Math.ceil((new Date(g.deadline) - new Date()) / 86400000) : null
        return (
          <div key={g.id} style={{ border: '0.5px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1rem', marginBottom: '.75rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 8 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                <span style={{ fontSize: 18 }}>
                  {{ coin: '💰', barbell: '🏋️', chart: '📈', scale: '⚖️', ruler: '📏', run: '🏃', star: '⭐', trophy: '🏆', heart: '❤️' }[g.icon] || '🎯'}
                </span>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{g.title}</span>
                <span style={{ fontSize: 11, padding: '2px 8px', borderRadius: 4, background: catBg[g.cat], color: catText[g.cat] }}>{catLabels[g.cat]}</span>
                {done && <Badge variant="win">Atteint ✓</Badge>}
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <Btn variant="icon" style={{ padding: '4px 8px' }} onClick={() => editProgress(g.id)}>✎</Btn>
                <Btn variant="danger" style={{ padding: '4px 8px' }} onClick={() => setState(s => ({ ...s, goals: s.goals.filter(x => x.id !== g.id) }))}>✕</Btn>
              </div>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 6 }}>
              <span style={{ color: 'var(--text2)' }}>{g.current} / {g.target} {g.unit}</span>
              <div style={{ display: 'flex', gap: 10 }}>
                <span style={{ fontWeight: 500, color: catColors[g.cat] }}>{p}%</span>
                {daysLeft !== null && <span style={{ color: daysLeft < 30 ? 'var(--red)' : 'var(--text2)' }}>{daysLeft > 0 ? daysLeft + 'j' : 'Dépassé'}</span>}
              </div>
            </div>
            <ProgressBar value={p} color={catColors[g.cat]} />
            {g.desc && <div style={{ fontSize: 12, color: 'var(--text2)', marginTop: 6 }}>{g.desc}</div>}
          </div>
        )
      })}
      {!filtered.length && <Empty>Aucun objectif dans cette catégorie.</Empty>}

      {showModal && (
        <Modal title="Nouvel objectif" onClose={() => setShowModal(false)}>
          <Grid cols={2} style={{ marginBottom: 10 }}>
            <FormGroup label="Titre"><input value={form.title} placeholder="Squat 150kg, 50K..." onChange={e => setForm(p => ({ ...p, title: e.target.value }))} /></FormGroup>
            <FormGroup label="Catégorie">
              <select value={form.cat} onChange={e => setForm(p => ({ ...p, cat: e.target.value }))}>
                <option value="fin">Financier</option><option value="tra">Trading</option>
                <option value="gym">Salle / Perf</option><option value="spt">Sport</option><option value="vie">Vie</option>
              </select>
            </FormGroup>
          </Grid>
          <Grid cols={3} style={{ marginBottom: 10 }}>
            <FormGroup label="Valeur actuelle"><input type="number" value={form.current} step="0.1" placeholder="0" onChange={e => setForm(p => ({ ...p, current: e.target.value }))} /></FormGroup>
            <FormGroup label="Cible"><input type="number" value={form.target} step="0.1" placeholder="100" onChange={e => setForm(p => ({ ...p, target: e.target.value }))} /></FormGroup>
            <FormGroup label="Unité"><input value={form.unit} placeholder="kg, $, %, cm..." onChange={e => setForm(p => ({ ...p, unit: e.target.value }))} /></FormGroup>
          </Grid>
          <Grid cols={2} style={{ marginBottom: 10 }}>
            <FormGroup label="Date limite"><input type="date" value={form.deadline} onChange={e => setForm(p => ({ ...p, deadline: e.target.value }))} /></FormGroup>
            <FormGroup label="Icône">
              <select value={form.icon} onChange={e => setForm(p => ({ ...p, icon: e.target.value }))}>
                <option value="coin">💰 Argent</option><option value="barbell">🏋️ Haltère</option>
                <option value="chart">📈 Trading</option><option value="scale">⚖️ Poids</option>
                <option value="ruler">📏 Mensuration</option><option value="run">🏃 Cardio</option>
                <option value="star">⭐ Perso</option><option value="trophy">🏆 Trophée</option>
              </select>
            </FormGroup>
          </Grid>
          <FormGroup label="Description" style={{ marginBottom: 10 }}><textarea value={form.desc} placeholder="Détails, stratégie..." onChange={e => setForm(p => ({ ...p, desc: e.target.value }))} /></FormGroup>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: '1rem' }}>
            <Btn variant="outline" onClick={() => setShowModal(false)}>Annuler</Btn>
            <Btn onClick={addGoal}>Créer</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}

export function Trso({ state, setState }) {
  const tr = state.trso
  const c = tr.currency
  const p = pct(tr.current, tr.goal)
  const [mov, setMov] = useState({ amt: '', cat: 'inv', date: TODAY, note: '' })
  const catLabels = { inv: 'Investissement', rac: 'Rachat compte', per: 'Personnel', dep: 'Dépôt capital' }

  const update = (key, val) => setState(s => ({ ...s, trso: { ...s.trso, [key]: val } }))

  const addMov = () => {
    if (!mov.amt) return
    setState(s => {
      const newCurrent = mov.cat === 'dep' ? s.trso.current + +mov.amt : s.trso.current
      return { ...s, trso: { ...s.trso, current: newCurrent, history: [{ id: Date.now(), ...mov, amt: +mov.amt, label: catLabels[mov.cat] }, ...s.trso.history] } }
    })
    setMov(p => ({ ...p, amt: '', note: '' }))
  }

  const updateSplit = (i, val) => {
    setState(s => ({ ...s, trso: { ...s.trso, split: s.trso.split.map((sp, idx) => idx === i ? { ...sp, pct: +val } : sp) } }))
  }

  return (
    <div>
      <Card>
        <SectionLabel>Objectif principal</SectionLabel>
        <Grid cols={3} style={{ marginBottom: 10 }}>
          <FormGroup label="Objectif"><input type="number" value={tr.goal} onChange={e => update('goal', +e.target.value)} /></FormGroup>
          <FormGroup label="Capital actuel"><input type="number" value={tr.current} onChange={e => update('current', +e.target.value)} /></FormGroup>
          <FormGroup label="Devise"><select value={tr.currency} onChange={e => update('currency', e.target.value)}><option value="$">$ USD</option><option value="€">€ EUR</option></select></FormGroup>
        </Grid>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 13, marginBottom: 4 }}>
          <span style={{ color: 'var(--text2)' }}>Progression</span>
          <span style={{ fontWeight: 500, color: 'var(--green)' }}>{p}% — {fmt(tr.current, c)} / {fmt(tr.goal, c)}</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>{fmt(tr.goal - tr.current, c)} restants</div>
        <ProgressBar value={p} />
      </Card>

      <Card>
        <SectionLabel>Répartition</SectionLabel>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 10, marginBottom: '1rem' }}>
          {tr.split.map(s => (
            <div key={s.id} style={{ border: '0.5px solid var(--border)', borderRadius: 'var(--radius-lg)', padding: '1rem' }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 6 }}>{s.label}</div>
              <div style={{ fontSize: 20, fontWeight: 500, color: s.color, marginBottom: 2 }}>{fmt(tr.current * s.pct / 100, c)}</div>
              <div style={{ fontSize: 12, color: 'var(--text2)' }}>{s.pct}%</div>
            </div>
          ))}
        </div>
        {tr.split.map((s, i) => (
          <div key={s.id} style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--text2)', width: 130 }}>{s.label}</span>
            <input type="range" min="0" max="100" step="1" value={s.pct} onChange={e => updateSplit(i, e.target.value)} style={{ flex: 1, border: 'none', padding: 0 }} />
            <span style={{ fontSize: 13, fontWeight: 500, minWidth: 36, color: s.color }}>{s.pct}%</span>
          </div>
        ))}
      </Card>

      <Card>
        <SectionLabel>Mouvements</SectionLabel>
        <div style={{ display: 'flex', gap: 8, marginBottom: 10, flexWrap: 'wrap' }}>
          <div style={{ flex: 1, minWidth: 80 }}><FormGroup label="Montant"><input type="number" value={mov.amt} placeholder="500" onChange={e => setMov(p => ({ ...p, amt: e.target.value }))} /></FormGroup></div>
          <div style={{ flex: 1, minWidth: 120 }}><FormGroup label="Catégorie"><select value={mov.cat} onChange={e => setMov(p => ({ ...p, cat: e.target.value }))}><option value="inv">Investissement</option><option value="rac">Rachat compte</option><option value="per">Personnel</option><option value="dep">Dépôt capital</option></select></FormGroup></div>
          <div style={{ flex: 1, minWidth: 100 }}><FormGroup label="Date"><input type="date" value={mov.date} onChange={e => setMov(p => ({ ...p, date: e.target.value }))} /></FormGroup></div>
          <div style={{ flex: 1, minWidth: 100 }}><FormGroup label="Note"><input value={mov.note} onChange={e => setMov(p => ({ ...p, note: e.target.value }))} /></FormGroup></div>
        </div>
        <Btn variant="outline" onClick={addMov}>+ Ajouter mouvement</Btn>
        <div style={{ marginTop: '1rem' }}>
          {tr.history.map(h => (
            <div key={h.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '0.5px solid var(--border)', fontSize: 13 }}>
              <div><span style={{ fontWeight: 500 }}>{h.label}</span>{h.note && <span style={{ color: 'var(--text2)', marginLeft: 6 }}>— {h.note}</span>}</div>
              <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
                <span style={{ fontSize: 12, color: 'var(--text2)' }}>{h.date}</span>
                <span style={{ fontWeight: 500, color: 'var(--green)' }}>+{fmt(h.amt, c)}</span>
                <Btn variant="danger" style={{ padding: '3px 7px', fontSize: 11 }} onClick={() => setState(s => ({ ...s, trso: { ...s.trso, history: s.trso.history.filter(x => x.id !== h.id) } }))}>✕</Btn>
              </div>
            </div>
          ))}
          {!tr.history.length && <Empty>Aucun mouvement.</Empty>}
        </div>
      </Card>
    </div>
  )
}

export function Coach({ state }) {
  const [messages, setMessages] = useState([
    { role: 'ai', content: 'Bonjour ! Je suis ton coach personnel. Je connais tes données de trading, tes perfs à la salle et tes objectifs. Pose-moi n\'importe quelle question !' }
  ])
  const [input, setInput] = useState('')
  const [loading, setLoading] = useState(false)
  const [history, setHistory] = useState([])
  const bottomRef = React.useRef(null)

  React.useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: 'smooth' }) }, [messages])

  const buildContext = () => {
    const trades = state.pfs.flatMap(p => p.trades)
    const wins = trades.filter(t => t.result === 'WIN')
    const n = trades.length
    const wr = n ? (wins.length / n * 100).toFixed(1) : 0
    const totalPnl = trades.reduce((s, t) => s + t.pnl, 0).toFixed(0)
    const prList = state.exos.map(e => { const best = e.perfs.length ? Math.max(...e.perfs.map(p => +p.weight)) : 0; return `${e.name}: PR=${best}kg (objectif ${e.target}kg)` }).join(', ')
    const lastSeche = state.seche.length ? state.seche[state.seche.length - 1] : null
    const goalsSummary = state.goals.map(g => `${g.title}: ${g.current}/${g.target}${g.unit} (${pct(g.current, g.target)}%)`).join(', ')
    return `Tu es un coach personnel expert en trading sur indices/actions, musculation et gestion financière. Tu parles en français, tu es direct, bienveillant et précis.
TRADING: ${n} trades, winrate ${wr}%, P&L total ${totalPnl}$, comptes: ${state.pfs.map(p => p.name + ' ' + p.phase).join(', ')}.
SALLE: ${prList || 'aucun record encore'}. ${lastSeche ? `Dernier poids: ${lastSeche.poids}kg, MG: ${lastSeche.mg || '?'}%` : 'Pas de données physiques.'}.
TRÉSORERIE: ${fmt(state.trso.current, state.trso.currency)} / ${fmt(state.trso.goal, state.trso.currency)} (${pct(state.trso.current, state.trso.goal)}%).
OBJECTIFS: ${goalsSummary}.
Réponds de façon personnalisée basée sur ces données réelles. Max 3-4 paragraphes.`
  }

  const send = async () => {
    const text = input.trim()
    if (!text || loading) return
    setInput('')
    setLoading(true)
    const newMsg = { role: 'user', content: text }
    setMessages(prev => [...prev, newMsg])
    const newHistory = [...history, { role: 'user', content: text }]
    try {
      const resp = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ model: 'claude-sonnet-4-20250514', max_tokens: 1000, system: buildContext(), messages: newHistory })
      })
      const data = await resp.json()
      const reply = data.content?.map(c => c.text || '').join('') || 'Erreur.'
      setMessages(prev => [...prev, { role: 'ai', content: reply }])
      setHistory([...newHistory, { role: 'assistant', content: reply }].slice(-20))
    } catch {
      setMessages(prev => [...prev, { role: 'ai', content: 'Erreur de connexion.' }])
    }
    setLoading(false)
  }

  const SUGGESTIONS = ['Analyse mon trading', 'Mes points faibles', 'Plan pour 50K', 'Optimiser ma sèche', 'Programme musculation', 'Améliorer mon RR']

  return (
    <Card style={{ padding: '1.25rem' }}>
      <SectionLabel>Coach IA — trading, salle, objectifs</SectionLabel>
      <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
        {SUGGESTIONS.map(s => (
          <button key={s} onClick={() => { setInput(s); }} style={{ padding: '5px 11px', fontSize: 12, border: '0.5px solid var(--border)', borderRadius: 'var(--radius)', background: 'transparent', color: 'var(--text2)', cursor: 'pointer' }}>{s}</button>
        ))}
      </div>
      <div style={{ height: 400, overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 10, paddingRight: 4 }}>
        {messages.map((m, i) => (
          <div key={i} style={{
            maxWidth: '88%', padding: '10px 14px', borderRadius: 12, fontSize: 13, lineHeight: 1.6,
            alignSelf: m.role === 'user' ? 'flex-end' : 'flex-start',
            background: m.role === 'user' ? 'var(--text)' : 'var(--bg2)',
            color: m.role === 'user' ? 'var(--bg)' : 'var(--text)',
            border: m.role === 'ai' ? '0.5px solid var(--border)' : 'none',
            whiteSpace: 'pre-wrap'
          }}>
            {m.content}
          </div>
        ))}
        {loading && (
          <div style={{ alignSelf: 'flex-start', background: 'var(--bg2)', border: '0.5px solid var(--border)', borderRadius: 12, padding: '10px 14px', fontSize: 13, color: 'var(--text2)' }}>
            En train de réfléchir...
          </div>
        )}
        <div ref={bottomRef} />
      </div>
      <div style={{ display: 'flex', gap: 8, borderTop: '0.5px solid var(--border)', paddingTop: 10 }}>
        <textarea
          value={input}
          onChange={e => setInput(e.target.value)}
          onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send() } }}
          placeholder="Pose une question... (Entrée pour envoyer)"
          style={{ flex: 1, height: 44, resize: 'none' }}
        />
        <button
          onClick={send}
          disabled={loading}
          style={{ background: 'var(--text)', color: 'var(--bg)', border: 'none', padding: '0 18px', borderRadius: 'var(--radius)', fontSize: 18, cursor: loading ? 'not-allowed' : 'pointer', opacity: loading ? 0.5 : 1, flexShrink: 0 }}
        >
          ↑
        </button>
      </div>
    </Card>
  )
}
