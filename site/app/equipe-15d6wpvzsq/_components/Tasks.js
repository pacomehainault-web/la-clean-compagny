'use client'

import { useState } from 'react'
import styles from '../admin.module.css'
import b from '../board.module.css'
import { Icon } from './Icon'
import { taskGroup, toDateInput, addDays, formatDayLabel } from '../_lib/crm'
import { TEAM } from '../_lib/team'

const GROUPS = [
  { id: 'late', label: 'En retard' },
  { id: 'today', label: "Aujourd'hui" },
  { id: 'soon', label: 'À venir' },
  { id: 'later', label: 'Sans date' },
]
const BOTH = 'À deux'
const byDue = (x, y) => ((x.due_on || '9999') < (y.due_on || '9999') ? -1 : 1)
const byDone = (x, y) => ((x.done_at || '') < (y.done_at || '') ? 1 : -1)
const dueLabel = (d) => formatDayLabel(`${d}T12:00:00`)
const num = (v) => Number(v).toLocaleString('fr-FR')

function Meta({ item, me, onOpenLead }) {
  const late = taskGroup(item) === 'late'
  const parts = []
  if (item.due_on) {
    parts.push(
      <span key="due" className={late ? styles.textDanger : ''}>
        {dueLabel(item.due_on)}
      </span>
    )
  }
  if (item.assignee && item.assignee !== me) parts.push(<span key="for">pour {item.assignee}</span>)
  if (item.created_by && item.created_by !== me && item.created_by !== item.assignee) parts.push(<span key="by">ajouté par {item.created_by}</span>)
  if (item.lead_id && onOpenLead) {
    parts.push(
      <button key="lead" type="button" className={styles.linkBtn} onClick={() => onOpenLead(item.lead_id)}>
        voir la fiche
      </button>
    )
  }
  return parts.length > 0 && <em className={b.meta}>{parts}</em>
}

function Check({ item, onToggle }) {
  return (
    <button type="button" className={styles.taskCheck} onClick={() => onToggle(item)} aria-label={item.done ? 'Marquer comme à faire' : 'Marquer comme fait'} aria-pressed={item.done}>
      {item.done && <Icon name="check" size={15} />}
    </button>
  )
}

function RowTools({ item, onEdit, onDelete }) {
  return (
    <div className={b.tools}>
      {onEdit && !item.done && (
        <button type="button" className={`${styles.iconBtnSm} ${b.edit}`} onClick={onEdit} aria-label={`Modifier ${item.title}`}>
          <Icon name="pen" size={15} />
        </button>
      )}
      {onDelete && (
        <button type="button" className={styles.iconBtnSm} onClick={() => onDelete(item)} aria-label={`Supprimer ${item.title}`}>
          <Icon name="trash" size={15} />
        </button>
      )}
    </div>
  )
}

export function TaskRow({ t, me, ready, onToggle, onUpdate, onDelete, onOpenLead }) {
  const [editing, setEditing] = useState(false)
  if (editing) {
    return (
      <li className={b.editRow}>
        <TaskForm initial={t} me={me} ready={ready} onSave={(changes) => onUpdate(t, changes)} onClose={() => setEditing(false)} />
      </li>
    )
  }
  return (
    <li className={`${styles.task} ${t.done ? styles.taskDone : ''}`}>
      <Check item={t} onToggle={onToggle} />
      <div className={styles.taskBody}>
        <span>{t.title}</span>
        {t.details && <p className={b.details}>{t.details}</p>}
        <Meta item={t} me={me} onOpenLead={onOpenLead} />
      </div>
      <RowTools item={t} onEdit={onUpdate && (() => setEditing(true))} onDelete={onDelete} />
    </li>
  )
}

// Formulaire commun : ajout (écran Tâches et bouton « + ») et modification.
export function TaskForm({ kind = 'tache', initial = null, sheet = false, me, ready, onSave, onClose }) {
  const goal = kind === 'objectif'
  const today = new Date()
  const day = (n) => toDateInput(addDays(today, n).toISOString())
  const blank = { title: '', who: me || BOTH, due: goal ? '' : day(0), details: '', target: '', unit: '', progress: '' }
  const [f, setF] = useState(
    initial
      ? { title: initial.title, who: initial.assignee || BOTH, due: initial.due_on || '', details: initial.details || '', target: initial.target ?? '', unit: initial.unit || '', progress: initial.progress ?? '' }
      : blank
  )
  const [busy, setBusy] = useState(false)
  const set = (k, v) => setF((x) => ({ ...x, [k]: v }))
  const dues = goal
    ? [
        ['Dans 1 mois', day(30)],
        ['Dans 3 mois', day(90)],
        ['Sans date', ''],
      ]
    : [
        ["Aujourd'hui", day(0)],
        ['Demain', day(1)],
        ['Dans 1 semaine', day(7)],
        ['Sans date', ''],
      ]

  async function submit(e) {
    e.preventDefault()
    if (!f.title.trim() || busy) return
    setBusy(true)
    const row = { title: f.title.trim(), due_on: f.due || null }
    if (ready) Object.assign(row, { assignee: f.who === BOTH ? null : f.who, details: f.details.trim() || null })
    if (goal) Object.assign(row, { target: Number(f.target) > 0 ? Number(f.target) : null, unit: f.unit.trim() || null })
    if (goal && initial) row.progress = Math.max(0, Number(f.progress) || 0)
    const ok = await onSave(row)
    setBusy(false)
    if (!ok) return
    if (!initial) setF({ ...blank, who: f.who })
    onClose?.()
  }

  const other = f.who !== me && f.who !== BOTH
  return (
    <form onSubmit={submit} className={sheet ? '' : b.form}>
      <section className={sheet ? styles.sheetSection : b.fields}>
        <label className={styles.field}>
          {goal ? 'Objectif' : 'À faire'}
          <input
            value={f.title}
            maxLength={200}
            onChange={(e) => set('title', e.target.value)}
            placeholder={goal ? 'Ex. relancer la prospection par mail' : 'Ex. finir les affiches, rappeler BMW Angers…'}
            autoFocus={sheet || Boolean(initial)}
          />
        </label>
        {ready && (
          <div className={b.group} role="group" aria-label="Pour qui ?">
            <span>Pour qui ?</span>
            <div className={styles.chipsWrap}>
              {[...TEAM, BOTH].map((n) => (
                <button type="button" key={n} className={`${styles.chip} ${f.who === n ? styles.chipOn : ''}`} aria-pressed={f.who === n} onClick={() => set('who', n)}>
                  {n === me ? `${n} (moi)` : n}
                </button>
              ))}
            </div>
          </div>
        )}
        <div className={b.group} role="group" aria-label="Date limite">
          <span>Date limite</span>
          <div className={styles.chipsWrap}>
            {dues.map(([label, v]) => (
              <button type="button" key={label} className={`${styles.chip} ${f.due === v ? styles.chipOn : ''}`} aria-pressed={f.due === v} onClick={() => set('due', v)}>
                {label}
              </button>
            ))}
            <input type="date" className={styles.chipDate} value={f.due} onChange={(e) => set('due', e.target.value)} aria-label="Autre date" />
          </div>
        </div>
        {goal && (
          <div className={styles.grid2}>
            <label className={styles.field}>
              Chiffre à atteindre (facultatif)
              <input type="number" min="1" step="any" inputMode="decimal" value={f.target} onChange={(e) => set('target', e.target.value)} placeholder="Ex. 200" />
            </label>
            <label className={styles.field}>
              De quoi ?
              <input value={f.unit} maxLength={40} onChange={(e) => set('unit', e.target.value)} placeholder="Ex. mails envoyés, entreprises visitées" />
            </label>
          </div>
        )}
        {goal && initial && Number(f.target) > 0 && (
          <label className={styles.field}>
            Déjà fait
            <input type="number" min="0" step="any" inputMode="decimal" value={f.progress} onChange={(e) => set('progress', e.target.value)} />
          </label>
        )}
        {ready && (
          <label className={styles.field}>
            Détails (facultatif)
            <textarea rows={2} maxLength={2000} value={f.details} onChange={(e) => set('details', e.target.value)} placeholder="Format, lien, idées, consignes…" />
          </label>
        )}
        {ready && !initial && other && <p className={styles.hint}>{f.who} sera prévenu par une notification.</p>}
      </section>
      <div className={sheet ? styles.sheetFoot : styles.rowBtns}>
        {!sheet && onClose && (
          <button type="button" className={styles.btnSecondary} onClick={onClose}>
            Annuler
          </button>
        )}
        <button type="submit" className={`${styles.btnPrimary} ${sheet ? styles.btnBlock : ''}`} disabled={busy || !f.title.trim()}>
          {busy ? 'Enregistrement…' : initial ? 'Enregistrer' : goal ? "Ajouter l'objectif" : 'Ajouter la tâche'}
        </button>
      </div>
    </form>
  )
}

function GoalCard({ g, me, onToggle, onUpdate, onDelete }) {
  const [editing, setEditing] = useState(false)
  const [amount, setAmount] = useState('')
  const target = Number(g.target) || 0
  const progress = Number(g.progress) || 0
  const pct = target ? Math.min(100, Math.round((progress / target) * 100)) : 0
  const label = `${num(progress)} sur ${num(target)}${g.unit ? ` ${g.unit}` : ''}`

  function add(e) {
    e.preventDefault()
    const n = Number(amount.replace(',', '.'))
    if (!n) return
    onUpdate(g, { progress: Math.max(0, progress + n) })
    setAmount('')
  }

  if (editing) {
    return (
      <li className={styles.block}>
        <TaskForm kind="objectif" initial={g} me={me} ready onSave={(changes) => onUpdate(g, changes)} onClose={() => setEditing(false)} />
      </li>
    )
  }
  return (
    <li className={`${styles.block} ${b.goal} ${g.done ? styles.taskDone : ''}`}>
      <div className={b.goalHead}>
        <div className={styles.taskBody}>
          <strong>{g.title}</strong>
          {g.details && <p className={b.details}>{g.details}</p>}
          <em className={b.meta}>
            <span>{g.assignee ? (g.assignee === me ? 'pour vous' : `pour ${g.assignee}`) : 'à deux'}</span>
            {g.due_on && <span className={taskGroup(g) === 'late' ? styles.textDanger : ''}>{dueLabel(g.due_on)}</span>}
          </em>
        </div>
        <RowTools item={g} onEdit={() => setEditing(true)} onDelete={onDelete} />
      </div>
      {target > 0 && (
        <>
          <div className={b.bar} role="progressbar" aria-valuemin={0} aria-valuemax={100} aria-valuenow={pct} aria-label={label}>
            <i style={{ width: `${pct}%` }} />
          </div>
          <p className={b.count}>
            <strong>{label}</strong>
            <span>{pct} %</span>
          </p>
        </>
      )}
      <div className={b.goalActs}>
        {target > 0 && !g.done && (
          <form onSubmit={add} className={b.addRow}>
            <input value={amount} onChange={(e) => setAmount(e.target.value)} inputMode="decimal" placeholder="+ 10" aria-label={`Ajouter à l'avancement de ${g.title}`} />
            <button type="submit" className={styles.btnSecondary} disabled={!Number(amount.replace(',', '.'))}>
              Ajouter
            </button>
          </form>
        )}
        <button type="button" className={pct >= 100 && !g.done ? styles.btnPrimary : styles.btnSecondary} onClick={() => onToggle(g)}>
          <Icon name={g.done ? 'refresh' : 'trophy'} size={16} /> {g.done ? 'Rouvrir' : 'Objectif atteint'}
        </button>
      </div>
    </li>
  )
}

function DoneSection({ items, children }) {
  const [show, setShow] = useState(false)
  if (!items.length) return null
  return (
    <section className={styles.block}>
      <header className={styles.blockHead}>
        <h2>Terminé</h2>
        <button type="button" className={styles.linkBtn} onClick={() => setShow((v) => !v)}>
          {show ? 'Masquer' : `Afficher (${items.length})`}
        </button>
      </header>
      {show && <ul className={styles.taskList}>{items.slice(0, 30).map(children)}</ul>}
    </section>
  )
}

// Tâches et objectifs d'Enzo et Pacôme : qui fait quoi, pour quand.
export default function Tasks({ tasks, goals, me, ready, onAdd, onUpdate, onToggle, onDelete, onOpenLead }) {
  const [tab, setTab] = useState('taches')
  const [who, setWho] = useState('tous')
  const [adding, setAdding] = useState(false)
  const now = new Date()
  const isGoals = ready && tab === 'objectifs'
  const table = isGoals ? 'goals' : 'tasks'
  // Une tâche à deux reste visible dans la liste de chacun.
  const seen = (x) => who === 'tous' || !x.assignee || x.assignee === who
  const list = (isGoals ? goals : tasks).filter(seen)
  const open = list.filter((x) => !x.done).sort(byDue)
  const done = list.filter((x) => x.done).sort(byDone)
  const actions = { me, onToggle: (x) => onToggle(table, x), onUpdate: (x, c) => onUpdate(table, x, c), onDelete: (x) => onDelete(table, x) }
  const left = (n) => [...tasks, ...goals].filter((x) => !x.done && (!x.assignee || x.assignee === n)).length

  return (
    <div className={styles.stack}>
      {!ready && <p className={styles.errBar}>Le partage des tâches, les objectifs et leurs notifications s&apos;activeront après la mise à jour de la base de données.</p>}

      {ready && (
        <div className={b.head}>
          <div className={styles.segment} role="tablist" aria-label="Tâches ou objectifs">
            {[
              ['taches', 'Tâches'],
              ['objectifs', 'Objectifs'],
            ].map(([id, label]) => (
              <button
                type="button"
                role="tab"
                key={id}
                aria-selected={tab === id}
                className={tab === id ? styles.segOn : ''}
                onClick={() => {
                  setTab(id)
                  setAdding(false)
                }}
              >
                {label}
              </button>
            ))}
          </div>
          <div className={styles.chips} role="group" aria-label="Afficher">
            {['tous', ...TEAM].map((n) => (
              <button type="button" key={n} className={`${styles.chip} ${who === n ? styles.chipOn : ''}`} aria-pressed={who === n} onClick={() => setWho(n)}>
                {n === 'tous' ? 'Tout' : n}
                {n !== 'tous' && left(n) > 0 && <span className={styles.count}>{left(n)}</span>}
              </button>
            ))}
          </div>
        </div>
      )}

      {adding ? (
        <section className={styles.block}>
          <TaskForm key={tab} kind={isGoals ? 'objectif' : 'tache'} me={me} ready={ready} onSave={(row) => onAdd(table, row)} onClose={() => setAdding(false)} />
        </section>
      ) : (
        <button type="button" className={`${styles.btnPrimary} ${b.addBtn}`} onClick={() => setAdding(true)}>
          <Icon name="plus" size={17} /> {isGoals ? 'Nouvel objectif' : 'Nouvelle tâche'}
        </button>
      )}

      {open.length === 0 && (
        <div className={styles.emptyState}>
          <Icon name={isGoals ? 'trophy' : 'check'} size={22} />
          <p>
            {isGoals ? (
              <>
                <strong>Aucun objectif en cours.</strong> Par exemple : 200 mails de prospection pour l&apos;un, 20 entreprises visitées pour l&apos;autre.
              </>
            ) : (
              <>
                <strong>Rien à faire.</strong> Notez ici tout ce qui n&apos;est pas un client : affiches, produits, matériel, appels aux garages…
              </>
            )}
          </p>
        </div>
      )}

      {isGoals && open.length > 0 && (
        <ul className={b.goals}>
          {open.map((g) => (
            <GoalCard key={g.id} g={g} {...actions} />
          ))}
        </ul>
      )}

      {!isGoals &&
        GROUPS.map((g) => {
          const items = open.filter((t) => taskGroup(t, now) === g.id)
          if (!items.length) return null
          return (
            <section key={g.id} className={styles.block}>
              <header className={styles.blockHead}>
                <h2 className={g.id === 'late' ? styles.textDanger : ''}>{g.label}</h2>
                <span className={styles.count}>{items.length}</span>
              </header>
              <ul className={styles.taskList}>
                {items.map((t) => (
                  <TaskRow key={t.id} t={t} ready={ready} onOpenLead={onOpenLead} {...actions} />
                ))}
              </ul>
            </section>
          )
        })}

      <DoneSection key={tab} items={done}>
        {(x) => <TaskRow key={x.id} t={x} ready={ready} {...actions} />}
      </DoneSection>
    </div>
  )
}
