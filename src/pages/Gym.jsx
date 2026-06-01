import React, { useState } from 'react'
import { Card, SectionLabel, FormGroup, Grid, Btn, Badge, ProgressBar, SubTabBar, Modal, Empty } from '../components/UI'
import { pct, TODAY } from '../lib/state'

const GROUPS = ['Pectoraux','Dos','Épaules','Biceps','Triceps','Quadriceps','Ischio-jambiers','Fessiers','Mollets','Abdominaux','Full Body']

export default function Gym({ state, setState }) {
  const [tab, setTab] = useState('perf')
  const [showExoModal, setShowExoModal] = useState(false)
  const [exoForm, setExoForm] = useState({ name: '', group: 'Pectoraux', target: '' })
  const [perf, setPerf] = useState({ exoId: '', date: TODAY, weight: '', reps: '', sets: '3', note: '' })
  const [seche, setSeche] = useState({ date: TODAY, poids: '', mg: '', mm: '', taille: '', hanches: '', brasG: '', brasD: '', poitrine: '', cuisseG: '', cuisseD: '', mollet: '' })
  const [log, setLog] = useState({ date: TODAY, type: 'Push (Pecs / Épaules / Triceps)', duration: '', intensity: 'Intense', energy: 'Bonne', notes: '' })

  const addExo = () => {
    if (!exoForm.name) return
    setState(s => ({ ...s, exos: [...s.exos, { id: Date.now(), ...exoForm, target: +exoForm.target || 100, perfs: [] }] }))
    setShowExoModal(false)
    setExoForm({ name: '', group: 'Pectoraux', target: '' })
  }

  const deleteExo = id => setState(s => ({ ...s, exos: s.exos.filter(e => e.id !== id) }))

  const addPerf = () => {
    if (!perf.weight) return
    const exoId = +(perf.exoId || state.exos[0]?.id)
    setState(s => ({ ...s, exos: s.exos.map(e => e.id === exoId ? { ...e, perfs: [{ id: Date.now(), ...perf, weight: +perf.weight, reps: +perf.reps, sets: +perf.sets }, ...e.perfs] } : e) }))
    setPerf(p => ({ ...p, weight: '', reps: '', note: '' }))
  }

  const addSeche = () => {
    if (!seche.poids) return
    setState(s => ({ ...s, seche: [...s.seche, { id: Date.now(), ...seche, poids: +seche.poids }] }))
    setSeche({ date: TODAY, poids: '', mg: '', mm: '', taille: '', hanches: '', brasG: '', brasD: '', poitrine: '', cuisseG: '', cuisseD: '', mollet: '' })
  }

  const addLog = () => {
    if (!log.notes) return
    setState(s => ({ ...s, gymLogs: [{ id: Date.now(), ...log }, ...s.gymLogs] }))
    setLog(p => ({ ...p, notes: '', duration: '' }))
  }

  const groups = {}
  state.exos.forEach(e => { if (!groups[e.group]) groups[e.group] = []; groups[e.group].push(e) })

  const lastSeche = state.seche.length ? state.seche[state.seche.length - 1] : null
  const firstSeche = state.seche.length ? state.seche[0] : null

  return (
    <div>
      <SubTabBar
        tabs={[{ id: 'perf', label: '💪 Perfs & PR' }, { id: 'seche', label: '⚖️ Sèche / Physique' }, { id: 'log', label: '📋 Journal séances' }]}
        active={tab}
        onChange={setTab}
      />

      {tab === 'perf' && (
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
            <span style={{ fontSize: 14, fontWeight: 500 }}>Exercices & records personnels</span>
            <Btn onClick={() => setShowExoModal(true)}>+ Exercice</Btn>
          </div>

          {Object.entries(groups).map(([g, exos]) => (
            <div key={g} style={{ marginBottom: '1.25rem' }}>
              <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 8, color: 'var(--coral)', display: 'flex', alignItems: 'center', gap: 6 }}>
                💪 {g}
              </div>
              {exos.map(e => {
                const best = e.perfs.length ? Math.max(...e.perfs.map(p => +p.weight)) : 0
                const last = e.perfs[0]
                const p = pct(best, e.target)
                return (
                  <div key={e.id} style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '10px 12px', marginBottom: 4 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 6 }}>
                      <div>
                        <div style={{ fontSize: 13, fontWeight: 500 }}>{e.name}</div>
                        <div style={{ fontSize: 11, color: 'var(--text2)', marginTop: 2 }}>
                          Objectif: {e.target}kg{last ? ` · Dernier: ${last.weight}kg ×${last.reps} (${last.date})` : ' — pas encore de perfs'}
                        </div>
                      </div>
                      <div style={{ textAlign: 'right', display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4 }}>
                        <span style={{ color: 'var(--green)', fontWeight: 500, fontSize: 14 }}>{best ? best + 'kg PR' : '—'}</span>
                        <span style={{ fontSize: 11, color: 'var(--text2)' }}>{p}% objectif</span>
                        <Btn variant="danger" style={{ padding: '3px 7px', fontSize: 11 }} onClick={() => deleteExo(e.id)}>✕</Btn>
                      </div>
                    </div>
                    <ProgressBar value={p} color="var(--coral)" height={5} />
                  </div>
                )
              })}
            </div>
          ))}
          {state.exos.length === 0 && <Empty>Aucun exercice. Ajoutez-en un.</Empty>}

          <Card style={{ marginTop: '.5rem' }}>
            <SectionLabel>Ajouter une performance</SectionLabel>
            <Grid cols={4} style={{ marginBottom: 10 }}>
              <FormGroup label="Exercice">
                <select value={perf.exoId || state.exos[0]?.id} onChange={e => setPerf(p => ({ ...p, exoId: +e.target.value }))}>
                  {state.exos.map(e => <option key={e.id} value={e.id}>{e.name}</option>)}
                </select>
              </FormGroup>
              <FormGroup label="Date"><input type="date" value={perf.date} onChange={e => setPerf(p => ({ ...p, date: e.target.value }))} /></FormGroup>
              <FormGroup label="Charge (kg)"><input type="number" value={perf.weight} step="0.5" placeholder="100" onChange={e => setPerf(p => ({ ...p, weight: e.target.value }))} /></FormGroup>
              <FormGroup label="Reps"><input type="number" value={perf.reps} placeholder="5" onChange={e => setPerf(p => ({ ...p, reps: e.target.value }))} /></FormGroup>
            </Grid>
            <Grid cols={2} style={{ marginBottom: 10 }}>
              <FormGroup label="Séries"><input type="number" value={perf.sets} placeholder="3" onChange={e => setPerf(p => ({ ...p, sets: e.target.value }))} /></FormGroup>
              <FormGroup label="Notes"><input value={perf.note} placeholder="Technique, ressenti..." onChange={e => setPerf(p => ({ ...p, note: e.target.value }))} /></FormGroup>
            </Grid>
            <Btn onClick={addPerf}>✓ Enregistrer</Btn>
          </Card>
        </div>
      )}

      {tab === 'seche' && (
        <div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(130px,1fr))', gap: 8, marginBottom: '1rem' }}>
            {[
              ['Poids actuel', lastSeche ? lastSeche.poids + 'kg' : '—'],
              ['% MG', lastSeche?.mg ? lastSeche.mg + '%' : '—'],
              ['Tour de taille', lastSeche?.taille ? lastSeche.taille + 'cm' : '—'],
              ['Bras (moy.)', lastSeche?.brasG ? ((lastSeche.brasG + lastSeche.brasD) / 2).toFixed(1) + 'cm' : '—'],
              ['Diff. début', lastSeche && firstSeche ? ((lastSeche.poids - firstSeche.poids) >= 0 ? '+' : '') + (lastSeche.poids - firstSeche.poids).toFixed(1) + 'kg' : '—'],
              ['Poitrine', lastSeche?.poitrine ? lastSeche.poitrine + 'cm' : '—'],
            ].map(([l, v], i) => (
              <div key={i} style={{ background: 'var(--bg2)', borderRadius: 'var(--radius)', padding: '.75rem 1rem' }}>
                <div style={{ fontSize: 11, color: 'var(--text2)', marginBottom: 4 }}>{l}</div>
                <div style={{ fontSize: 18, fontWeight: 500 }}>{v}</div>
              </div>
            ))}
          </div>

          <Card>
            <SectionLabel>Nouvelle mesure</SectionLabel>
            <Grid cols={4} style={{ marginBottom: 10 }}>
              <FormGroup label="Date"><input type="date" value={seche.date} onChange={e => setSeche(p => ({ ...p, date: e.target.value }))} /></FormGroup>
              <FormGroup label="Poids (kg)"><input type="number" value={seche.poids} step="0.1" placeholder="86.0" onChange={e => setSeche(p => ({ ...p, poids: e.target.value }))} /></FormGroup>
              <FormGroup label="% Masse grasse"><input type="number" value={seche.mg} step="0.1" placeholder="15.0" onChange={e => setSeche(p => ({ ...p, mg: e.target.value }))} /></FormGroup>
              <FormGroup label="Masse musculaire (kg)"><input type="number" value={seche.mm} step="0.1" placeholder="72.0" onChange={e => setSeche(p => ({ ...p, mm: e.target.value }))} /></FormGroup>
            </Grid>
            <Grid cols={4} style={{ marginBottom: 10 }}>
              {[['taille','Taille (cm)','82'],['hanches','Hanches (cm)','95'],['brasG','Bras gauche (cm)','37'],['brasD','Bras droit (cm)','37.5']].map(([k,l,ph]) => (
                <FormGroup key={k} label={l}><input type="number" value={seche[k]} step="0.5" placeholder={ph} onChange={e => setSeche(p => ({ ...p, [k]: e.target.value }))} /></FormGroup>
              ))}
            </Grid>
            <Grid cols={4} style={{ marginBottom: 10 }}>
              {[['poitrine','Poitrine (cm)','105'],['cuisseG','Cuisse G (cm)','58'],['cuisseD','Cuisse D (cm)','58'],['mollet','Mollet (cm)','36']].map(([k,l,ph]) => (
                <FormGroup key={k} label={l}><input type="number" value={seche[k]} step="0.5" placeholder={ph} onChange={e => setSeche(p => ({ ...p, [k]: e.target.value }))} /></FormGroup>
              ))}
            </Grid>
            <Btn onClick={addSeche}>💾 Enregistrer</Btn>
          </Card>

          <Card>
            <SectionLabel>Historique</SectionLabel>
            {[...state.seche].reverse().map(s => (
              <div key={s.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '8px 0', borderBottom: '0.5px solid var(--border)', fontSize: 13 }}>
                <span style={{ fontWeight: 500 }}>{s.date}</span>
                <div style={{ display: 'flex', gap: 12, fontSize: 12, color: 'var(--text2)', flexWrap: 'wrap' }}>
                  {s.poids && <span>Poids: <strong style={{ color: 'var(--text)' }}>{s.poids}kg</strong></span>}
                  {s.mg && <span>MG: {s.mg}%</span>}
                  {s.taille && <span>Taille: {s.taille}cm</span>}
                  {s.brasG && <span>Bras: {s.brasG}/{s.brasD}cm</span>}
                  {s.poitrine && <span>Poitrine: {s.poitrine}cm</span>}
                </div>
              </div>
            ))}
            {!state.seche.length && <Empty>Aucune mesure.</Empty>}
          </Card>
        </div>
      )}

      {tab === 'log' && (
        <div>
          <Card>
            <SectionLabel>Nouvelle séance</SectionLabel>
            <Grid cols={2} style={{ marginBottom: 10 }}>
              <FormGroup label="Date"><input type="date" value={log.date} onChange={e => setLog(p => ({ ...p, date: e.target.value }))} /></FormGroup>
              <FormGroup label="Type">
                <select value={log.type} onChange={e => setLog(p => ({ ...p, type: e.target.value }))}>
                  {['Push (Pecs / Épaules / Triceps)','Pull (Dos / Biceps)','Legs','Full Body','Cardio','Upper Body','PPL combiné'].map(t => <option key={t}>{t}</option>)}
                </select>
              </FormGroup>
            </Grid>
            <Grid cols={3} style={{ marginBottom: 10 }}>
              <FormGroup label="Durée (min)"><input type="number" value={log.duration} placeholder="75" onChange={e => setLog(p => ({ ...p, duration: e.target.value }))} /></FormGroup>
              <FormGroup label="Intensité">
                <select value={log.intensity} onChange={e => setLog(p => ({ ...p, intensity: e.target.value }))}>
                  {['Légère','Modérée','Intense','Maximum'].map(t => <option key={t}>{t}</option>)}
                </select>
              </FormGroup>
              <FormGroup label="Énergie">
                <select value={log.energy} onChange={e => setLog(p => ({ ...p, energy: e.target.value }))}>
                  {['Excellente','Bonne','Moyenne','Faible'].map(t => <option key={t}>{t}</option>)}
                </select>
              </FormGroup>
            </Grid>
            <FormGroup label="Exercices & notes" style={{ marginBottom: 10 }}>
              <textarea value={log.notes} placeholder="Développé couché 100kg ×5, Rowing barre 90kg ×8..." onChange={e => setLog(p => ({ ...p, notes: e.target.value }))} />
            </FormGroup>
            <Btn onClick={addLog}>💾 Enregistrer la séance</Btn>
          </Card>

          {state.gymLogs.map(l => (
            <Card key={l.id}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 6 }}>
                <div>
                  <span style={{ fontWeight: 500 }}>{l.type}</span>
                  <span style={{ fontSize: 12, color: 'var(--text2)', marginLeft: 8 }}>{l.date}{l.duration ? ' · ' + l.duration + 'min' : ''}</span>
                </div>
                <div style={{ display: 'flex', gap: 6 }}>
                  <Badge variant="info">{l.intensity}</Badge>
                  <Btn variant="danger" style={{ padding: '3px 7px' }} onClick={() => setState(s => ({ ...s, gymLogs: s.gymLogs.filter(x => x.id !== l.id) }))}>✕</Btn>
                </div>
              </div>
              <div style={{ fontSize: 13, lineHeight: 1.6 }}>{l.notes}</div>
            </Card>
          ))}
          {!state.gymLogs.length && <Empty>Aucune séance.</Empty>}
        </div>
      )}

      {showExoModal && (
        <Modal title="Nouvel exercice" onClose={() => setShowExoModal(false)}>
          <FormGroup label="Nom" style={{ marginBottom: 10 }}><input value={exoForm.name} placeholder="Développé couché..." onChange={e => setExoForm(p => ({ ...p, name: e.target.value }))} /></FormGroup>
          <Grid cols={2} style={{ marginBottom: 10 }}>
            <FormGroup label="Groupe musculaire">
              <select value={exoForm.group} onChange={e => setExoForm(p => ({ ...p, group: e.target.value }))}>
                {GROUPS.map(g => <option key={g}>{g}</option>)}
              </select>
            </FormGroup>
            <FormGroup label="Objectif PR (kg)"><input type="number" value={exoForm.target} step="0.5" placeholder="120" onChange={e => setExoForm(p => ({ ...p, target: e.target.value }))} /></FormGroup>
          </Grid>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: '1rem' }}>
            <Btn variant="outline" onClick={() => setShowExoModal(false)}>Annuler</Btn>
            <Btn onClick={addExo}>Créer</Btn>
          </div>
        </Modal>
      )}
    </div>
  )
}
