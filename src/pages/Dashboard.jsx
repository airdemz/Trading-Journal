import React, { useRef, useEffect } from 'react'
import { Chart, registerables } from 'chart.js'
import { Card, SectionLabel, MetricCard, MetricsGrid, ProgressBar } from '../components/UI'
import { allTrades, pct, fmt } from '../lib/state'

Chart.register(...registerables)

export default function Dashboard({ state }) {
  const equityRef = useRef(null)
  const pfRef = useRef(null)
  const equityChart = useRef(null)
  const pfChart = useRef(null)

  const trades = allTrades(state.pfs)
  const wins = trades.filter(t => t.result === 'WIN')
  const n = trades.length
  const totalPnl = trades.reduce((s, t) => s + t.pnl, 0)
  const wr = n ? wins.length / n * 100 : 0
  const c = state.trso.currency

  useEffect(() => {
    const sorted = [...trades].sort((a, b) => new Date(a.date) - new Date(b.date))
    let cum = 0
    const labels = [], data = []
    sorted.forEach(t => { cum += t.pnl; labels.push(t.date.slice(5)); data.push(+cum.toFixed(2)) })

    if (equityChart.current) equityChart.current.destroy()
    if (equityRef.current && labels.length) {
      equityChart.current = new Chart(equityRef.current, {
        type: 'line',
        data: { labels, datasets: [{ label: 'Équity', data, fill: true, borderColor: '#1D9E75', backgroundColor: 'rgba(29,158,117,.08)', tension: .3, pointRadius: 2, borderWidth: 2 }] },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { font: { size: 10 }, maxTicksLimit: 8 } }, y: { ticks: { callback: v => (v >= 0 ? '+' : '') + Math.round(v), font: { size: 10 } } } } }
      })
    }

    if (pfChart.current) pfChart.current.destroy()
    if (pfRef.current) {
      pfChart.current = new Chart(pfRef.current, {
        type: 'bar',
        data: {
          labels: state.pfs.map(p => p.name),
          datasets: [{ label: 'P&L', data: state.pfs.map(p => +p.trades.reduce((s, t) => s + t.pnl, 0).toFixed(2)), backgroundColor: state.pfs.map(p => p.color) }]
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { ticks: { font: { size: 11 } } }, y: { ticks: { callback: v => v + '$', font: { size: 10 } } } } }
      })
    }

    return () => {
      equityChart.current?.destroy()
      pfChart.current?.destroy()
    }
  }, [state.pfs])

  const tr = state.trso
  const trPct = pct(tr.current, tr.goal)

  return (
    <div>
      <MetricsGrid>
        <MetricCard label="Équity totale" value={`${totalPnl >= 0 ? '+' : ''}${c}${Math.round(totalPnl)}`} color={totalPnl >= 0 ? 'var(--green)' : 'var(--red)'} />
        <MetricCard label="Winrate global" value={`${wr.toFixed(1)}%`} />
        <MetricCard label="Trades" value={n} />
        <MetricCard label="Comptes PF" value={state.pfs.length} />
        <MetricCard label="Capital tréso" value={fmt(tr.current, c)} color="var(--green)" />
        <MetricCard label="Objectifs actifs" value={state.goals.filter(g => pct(g.current, g.target) < 100).length} />
      </MetricsGrid>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10, marginBottom: 10 }}>
        <Card>
          <SectionLabel>Courbe d'équity</SectionLabel>
          <div style={{ position: 'relative', height: 190 }}>
            <canvas ref={equityRef} role="img" aria-label="Courbe équity cumulée" />
          </div>
        </Card>
        <Card>
          <SectionLabel>P&L par compte</SectionLabel>
          <div style={{ position: 'relative', height: 190 }}>
            <canvas ref={pfRef} role="img" aria-label="P&L par compte" />
          </div>
        </Card>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
        <Card>
          <SectionLabel>Trésorerie</SectionLabel>
          <div style={{ fontSize: 13 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0' }}>
              <span style={{ color: 'var(--text2)' }}>Capital</span>
              <span style={{ fontWeight: 500, color: 'var(--green)' }}>{fmt(tr.current, c)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '6px 0', marginBottom: 8 }}>
              <span style={{ color: 'var(--text2)' }}>Objectif</span>
              <span style={{ fontWeight: 500 }}>{fmt(tr.goal, c)}</span>
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, color: 'var(--text2)', marginBottom: 4 }}>
              <span>{trPct}%</span>
              <span>{fmt(tr.goal - tr.current, c)} restants</span>
            </div>
            <ProgressBar value={trPct} />
          </div>
        </Card>
        <Card>
          <SectionLabel>Objectifs actifs</SectionLabel>
          {state.goals.slice(0, 4).map(g => {
            const p = pct(g.current, g.target)
            const col = { fin: '#1D9E75', tra: '#7F77DD', gym: '#D85A30', spt: '#378ADD', vie: '#EF9F27' }[g.cat]
            return (
              <div key={g.id} style={{ marginBottom: 10 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, marginBottom: 3 }}>
                  <span>{g.title}</span>
                  <span style={{ color: 'var(--text2)' }}>{g.current}/{g.target}{g.unit}</span>
                </div>
                <ProgressBar value={p} color={col} />
              </div>
            )
          })}
        </Card>
      </div>
    </div>
  )
}
