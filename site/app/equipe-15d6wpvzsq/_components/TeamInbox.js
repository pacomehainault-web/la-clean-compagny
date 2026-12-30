'use client'

import styles from '../admin.module.css'
import b from '../board.module.css'
import { Icon } from './Icon'
import { TEAM } from '../_lib/team'
import { timeAgo } from '../_lib/crm'

// « Qui utilise cet appareil ? » : sert à signer les tâches et à prévenir la bonne personne.
export function WhoPicker({ me, onPick }) {
  return (
    <section className={`${styles.panel} ${b.notice} ${b.who}`}>
      <div>
        <h2>Qui utilise cet appareil ?</h2>
        <p className={styles.hint}>Pour signer vos tâches et recevoir uniquement les vôtres en notification.</p>
      </div>
      <div className={styles.chipsWrap}>
        {TEAM.map((n) => (
          <button type="button" key={n} className={`${styles.chip} ${me === n ? styles.chipOn : ''}`} aria-pressed={me === n} onClick={() => onPick(n)}>
            {n}
          </button>
        ))}
      </div>
    </section>
  )
}

// La cloche : ce que l'autre a ajouté, terminé ou modifié.
export function InboxButton({ count, onClick }) {
  return (
    <button type="button" className={`${styles.iconBtn} ${b.bell}`} onClick={onClick} aria-label={count ? `Nouveautés : ${count} non lues` : 'Nouveautés'}>
      <Icon name="bell" />
      {count > 0 && <em>{count > 9 ? '9+' : count}</em>}
    </button>
  )
}

export function Inbox({ events, fresh, onClose, onOpenBoard }) {
  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Nouveautés">
      <button type="button" className={styles.backdrop} onClick={onClose} aria-label="Fermer" />
      <div className={`${styles.sheet} ${styles.sheetSmall}`}>
        <header className={styles.sheetHead}>
          <h2 className={b.inboxTitle}>Nouveautés</h2>
          <button type="button" className={styles.iconBtn} onClick={onClose} aria-label="Fermer">
            <Icon name="close" />
          </button>
        </header>
        <section className={`${styles.sheetSection} ${b.inboxBody}`}>
          {events.length === 0 ? (
            <p className={styles.hint}>Rien pour l&apos;instant. Vous serez prévenu ici dès qu&apos;une tâche ou un objectif vous est ajouté.</p>
          ) : (
            <ul className={b.inbox}>
              {events.slice(0, 30).map((e) => (
                <li key={e.id} className={fresh.includes(e.id) ? b.fresh : ''}>
                  <button type="button" onClick={onOpenBoard}>
                    <strong>{e.title}</strong>
                    {e.body && <span>{e.body}</span>}
                    <em>{timeAgo(e.created_at)}</em>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  )
}
