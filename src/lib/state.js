import { useState, useEffect } from 'react'

const INITIAL_STATE = {
  pfs: [
    { id: 1, name: 'FTMO #1', broker: 'FTMO', phase: 'Funded', capital: 100000, dd: 10, target: 10, color: '#1D9E75', trades: [] },
    { id: 2, name: 'MFF Challenge', broker: 'MyForexFunds', phase: 'Challenge', capital: 50000, dd: 8, target: 8, color: '#378ADD', trades: [] },
  ],
  exos: [
    { id: 1, name: 'Développé couché', group: 'Pectoraux', target: 140, perfs: [] },
    { id: 2, name: 'Squat', group: 'Quadriceps', target: 180, perfs: [] },
    { id: 3, name: 'Soulevé de terre', group: 'Dos', target: 200, perfs: [] },
    { id: 4, name: 'Développé militaire', group: 'Épaules', target: 80, perfs: [] },
    { id: 5, name: 'Rowing barre', group: 'Dos', target: 120, perfs: [] },
  ],
  seche: [],
  gymLogs: [],
  goals: [
    { id: 1, title: 'Capital 50K', cat: 'fin', current: 12400, target: 50000, unit: '$', icon: 'coin', deadline: '2026-12-31', desc: '' },
    { id: 2, title: 'Sécher à 80kg', cat: 'gym', current: 86, target: 80, unit: 'kg', icon: 'scale', deadline: '2026-09-01', desc: '' },
    { id: 3, title: 'Squat 160kg', cat: 'gym', current: 130, target: 160, unit: 'kg', icon: 'barbell', deadline: '', desc: '' },
    { id: 4, title: 'Winrate 65%', cat: 'tra', current: 58, target: 65, unit: '%', icon: 'chart', deadline: '', desc: '' },
    { id: 5, title: 'Bras 40cm', cat: 'gym', current: 37, target: 40, unit: 'cm', icon: 'ruler', deadline: '', desc: '' },
  ],
  trso: {
    goal: 50000,
    current: 12400,
    currency: '$',
    split: [
      { id: 'inv', label: 'Investissement', pct: 33, color: '#1D9E75' },
      { id: 'rac', label: 'Rachat compte', pct: 33, color: '#378ADD' },
      { id: 'per', label: 'Personnel', pct: 34, color: '#BA7517' },
    ],
    history: [],
  },
  journals: [],
  chatHistory: [],
}

export function useAppState() {
  const [state, setStateRaw] = useState(() => {
    try {
      const saved = localStorage.getItem('trading-journal-v1')
      return saved ? JSON.parse(saved) : INITIAL_STATE
    } catch {
      return INITIAL_STATE
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem('trading-journal-v1', JSON.stringify(state))
    } catch {}
  }, [state])

  const setState = (updater) => {
    setStateRaw(prev => typeof updater === 'function' ? updater(prev) : { ...prev, ...updater })
  }

  const exportData = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `trading-journal-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  const importData = (file) => {
    const reader = new FileReader()
    reader.onload = (e) => {
      try {
        const data = JSON.parse(e.target.result)
        setStateRaw(data)
      } catch {
        alert('Fichier invalide')
      }
    }
    reader.readAsText(file)
  }

  return { state, setState, exportData, importData }
}

export function calcPnl(t) {
  const e = +t.entry, x = +t.exit, q = +t.qty || 1
  if (!e || !x) return 0
  return +((( t.dir === 'LONG' ? x - e : e - x) * q).toFixed(2))
}

export function calcRR(t) {
  const e = +t.entry, sl = +t.sl, tp = +t.tp
  if (!e || !sl || !tp) return null
  const r = Math.abs(e - sl), w = Math.abs(tp - e)
  return r > 0 ? +(w / r).toFixed(2) : null
}

export function pct(a, b) {
  return b > 0 ? Math.min(100, +(a / b * 100).toFixed(1)) : 0
}

export function fmt(v, c = '$') {
  return c + new Intl.NumberFormat('fr-FR').format(Math.round(v))
}

export function allTrades(pfs) {
  return pfs.flatMap(p => p.trades.map(t => ({ ...t, pfName: p.name, pfColor: p.color, pfId: p.id })))
}

export const TODAY = new Date().toISOString().slice(0, 10)
