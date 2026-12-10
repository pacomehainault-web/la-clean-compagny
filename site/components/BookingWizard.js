'use client'

import { useEffect, useMemo, useState } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import styles from './BookingWizard.module.css'
import {
  CATALOG,
  QUICK_SIZES,
  EXTERIOR_ADDON,
  toggleSelection,
  requiredBy,
  startingPrice,
  selectionLines,
  selectionTotal,
  selectionMinutes,
  selectionLabel,
} from '@/lib/catalog'
import { fetchBusy, bookSlot, freeSlots, BOOKING_ERRORS, storedReferral, rememberReferral } from '@/lib/booking'
import { attributionForLead } from '@/lib/attribution'
import { trackBooking } from '@/lib/track'
import { CONTACT } from '@/lib/constants'
import AddressAutocomplete from './AddressAutocomplete'

const GROUPS = [
  { label: 'Intérieur', test: (c) => /intérieur/i.test(c.label) },
  { label: 'Extérieur', test: (c) => /lavage|décontamination/i.test(c.label) },
  { label: 'Lustrage & finitions', test: (c) => /lustrage|correction|phares/i.test(c.label) },
  { label: 'Moto', test: (c) => /moto/i.test(c.label) },
]

// Au-delà, la base refuse le rendez-vous : trop long pour une seule journée.
const MAX_MINUTES = 600

const pad = (n) => String(n).padStart(2, '0')
const duration = (m) => (m >= 60 ? `${Math.floor(m / 60)} h${m % 60 ? pad(m % 60) : ''}` : `${m} min`)
const isoDay = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`
const hhmm = (d) => `${d.getHours()}h${d.getMinutes() ? pad(d.getMinutes()) : ''}`
// Sans décimales pour un montant rond, avec centimes sinon (ex. 22,50 €).
const euros = (n) =>
  new Intl.NumberFormat('fr-FR', { style: 'currency', currency: 'EUR', minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 }).format(n)

function startOfDay(d = new Date()) {
  const x = new Date(d)
  x.setHours(0, 0, 0, 0)
  return x
}

export default function BookingWizard() {
  const router = useRouter()
  const params = useSearchParams()
  const items = useMemo(() => CATALOG.filter((c) => c.online), [])

  // Le client peut choisir plusieurs prestations pour le même rendez-vous.
  // `sel.ids` = prestations retenues, `sel.auto` = celles ajoutées d'office
  // parce qu'une autre les impose (ex. lavage extérieur avec le lustrage).
  // Préremplissage par lien : ?prestation=Sortie de Concession (&exterieur=1
  // pour ajouter le lavage extérieur à −50 %).
  const [sel, setSel] = useState(() => {
    const wanted = (params.get('prestation') || '').toLowerCase()
    const first = items.find((c) => c.short.toLowerCase() === wanted)
    let start = { ids: [], auto: [] }
    if (first) start = toggleSelection(start, first.id)
    if (first?.id === EXTERIOR_ADDON.formulaId && params.get('exterieur') === '1') start = toggleSelection(start, EXTERIOR_ADDON.id)
    return start
  })
  const [size, setSize] = useState(params.get('gabarit') || '')
  const [busy, setBusy] = useState(null)
  const [day, setDay] = useState(null)
  const [slot, setSlot] = useState(null)
  const [form, setForm] = useState(() => ({ name: '', phone: '', email: '', address: '', city: '', vehicle: '', notes: '', consent: false, ref: (params.get('parrain') || storedReferral() || '').toUpperCase().slice(0, 12) }))
  const [state, setState] = useState('idle')
  const [error, setError] = useState('')

  useEffect(() => {
    const p = params.get('parrain')
    if (p) rememberReferral(p)
  }, [params])

  const loadBusy = () =>
    fetchBusy(isoDay(new Date()), 21)
      .then((rows) => setBusy(rows || []))
      .catch(() => setBusy([]))

  useEffect(() => {
    loadBusy()
  }, [])

  const ids = sel.ids
  const isMoto = ids.includes('moto')
  const needsSize = items.some((c) => c.prices && ids.includes(c.id))
  const minutes = ids.length ? selectionMinutes(ids) : 120
  const tooLong = minutes > MAX_MINUTES
  const sizes = QUICK_SIZES.filter((s) => (isMoto ? s.id === 'moto' : s.id !== 'moto'))

  const days = useMemo(() => {
    const out = []
    for (let i = 0; out.length < 12 && i < 21; i++) {
      const d = new Date(startOfDay())
      d.setDate(d.getDate() + i)
      if (d.getDay() !== 0) out.push(d)
    }
    return out
  }, [])

  const slotsByDay = useMemo(() => {
    if (!busy) return null
    return new Map(days.map((d) => [isoDay(d), freeSlots(busy, d, minutes)]))
  }, [busy, days, minutes])

  const daySlots = day && slotsByDay ? slotsByDay.get(isoDay(day)) || [] : []
  const ready = ids.length > 0 && (!needsSize || size) && !tooLong

  // Une ligne par prestation, au prix du gabarit choisi. Le lavage extérieur
  // pris avec la Sortie de Concession est à −50 % (avantage de la formule).
  const lines = selectionLines(ids, size)
  const price = selectionTotal(lines)
  const bookedService = selectionLabel(ids)
  const promoOpen = ids.includes(EXTERIOR_ADDON.formulaId)
  const addonOn = promoOpen && ids.includes(EXTERIOR_ADDON.id)
  const addonKey = size === 'utilitaire' ? 'grand-suv' : size
  const addonPrice = EXTERIOR_ADDON.prices[addonKey] ?? EXTERIOR_ADDON.fromPrice
  const addonFull = EXTERIOR_ADDON.fullPrices[addonKey] ?? EXTERIOR_ADDON.fromFull
  const notes = items.filter((c) => c.requiresNote && ids.includes(c.id))

  // Ajoute ou retire une prestation (les règles vivent dans lib/catalog.js :
  // une seule prestation par famille, prestations obligatoires remises d'office).
  function pick(id) {
    const next = toggleSelection(sel, id)
    setSel(next)
    setSlot(null)
    if (next.ids.includes('moto')) setSize('moto')
    else if (size === 'moto') setSize('')
  }

  function set(k, v) {
    setForm((f) => ({ ...f, [k]: v }))
  }

  async function submit(e) {
    e.preventDefault()
    setError('')
    if (!slot) return setError('Choisissez un créneau.')
    setState('sending')
    try {
      const token = await bookSlot({
        p_first_name: form.name.trim(),
        p_phone: form.phone.trim(),
        p_email: form.email.trim() || null,
        p_service: bookedService,
        p_vehicle_size: size || null,
        p_vehicle: form.vehicle.trim() || null,
        p_address: form.address.trim(),
        p_city: form.city.trim() || null,
        p_start: slot.toISOString(),
        p_minutes: minutes,
        p_price: price,
        p_notes: form.notes.trim() || null,
        p_ref_code: form.ref.trim() || null,
        p_attribution: attributionForLead(),
        p_consent: Boolean(form.consent),
      })
      trackBooking({ service: bookedService, price })
      setState('done')
      router.push(`/suivi/${token}?nouveau=1`)
    } catch (err) {
      setState('idle')
      const msg = BOOKING_ERRORS[err.code] || "La réservation n'a pas pu être enregistrée. Réessayez ou appelez-nous."
      setError(msg)
      if (err.code === 'pris') {
        setSlot(null)
        loadBusy()
      }
    }
  }

  return (
    <form className={styles.wrap} onSubmit={submit}>
      <ol className={styles.steps}>
        <li className={styles.step}>
          <h2>
            <span>1</span> Vos prestations
          </h2>
          <p className={styles.hint}>Vous pouvez en choisir plusieurs : tout est fait dans le même rendez-vous.</p>
          {GROUPS.map((g) => {
            const list = items.filter(g.test)
            if (!list.length) return null
            return (
              <div key={g.label} className={styles.group}>
                <p className={styles.groupLabel}>{g.label}</p>
                <div className={styles.cards}>
                  {list.map((c) => {
                    const on = ids.includes(c.id)
                    const from = startingPrice(c, size)
                    const promo = promoOpen && c.id === EXTERIOR_ADDON.id
                    const lockedBy = on ? requiredBy(ids, c.id) : []
                    return (
                      <button type="button" key={c.id} className={`${styles.card} ${on ? styles.on : ''}`} onClick={() => pick(c.id)} aria-pressed={on}>
                        <strong>
                          {on && <span aria-hidden="true">✓ </span>}
                          {c.short}
                        </strong>
                        <span>
                          dès {promo ? euros(addonPrice) : euros(from)} {promo && <s>{euros(from)}</s>} · {duration(c.minutes)}
                        </span>
                        {promo && (
                          <em className={styles.cardPromo}>
                            🎁 −{EXTERIOR_ADDON.percent} % avec {EXTERIOR_ADDON.formulaName}
                          </em>
                        )}
                        {!promoOpen && c.id === EXTERIOR_ADDON.formulaId && (
                          <em className={styles.cardPromo}>
                            🎁 {EXTERIOR_ADDON.name} à −{EXTERIOR_ADDON.percent} %
                          </em>
                        )}
                        {lockedBy.length > 0 && <em className={styles.cardLock}>🔒 Obligatoire avec {lockedBy.join(', ')}</em>}
                      </button>
                    )
                  })}
                </div>
              </div>
            )
          })}
          {notes.map((c) => (
            <p key={c.id} className={styles.requireNote}>
              <strong>{c.short} :</strong> {c.requiresNote.replace(/^./, (l) => l.toLowerCase())}
            </p>
          ))}
          {needsSize && (
            <div className={styles.sizeGroup}>
              <p className={styles.groupLabel}>Votre véhicule</p>
              <div className={styles.chips}>
                {sizes.map((s) => (
                  <button type="button" key={s.id} className={`${styles.chip} ${size === s.id ? styles.on : ''}`} onClick={() => setSize(s.id)} aria-pressed={size === s.id}>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          )}
          {promoOpen && (
            <button type="button" className={`${styles.addon} ${addonOn ? styles.on : ''}`} onClick={() => pick(EXTERIOR_ADDON.id)} aria-pressed={addonOn}>
              <span className={styles.addonBadge}>🎁 Votre avantage {EXTERIOR_ADDON.formulaName}</span>
              <strong>
                {EXTERIOR_ADDON.name} à −{EXTERIOR_ADDON.percent} %
              </strong>
              <span className={styles.addonPrice}>
                dès <b>{euros(addonPrice)}</b> <s>{euros(addonFull)}</s> · vous économisez {euros(addonFull - addonPrice)}
              </span>
              <span>
                {EXTERIOR_ADDON.includesText}. Offre réservée à la formule {EXTERIOR_ADDON.formulaName}.
              </span>
              <span className={styles.addonAction}>{addonOn ? '✓ Ajouté à ma réservation' : '+ Ajouter à ma réservation'}</span>
            </button>
          )}
        </li>

        <li className={`${styles.step} ${!ready ? styles.locked : ''}`}>
          <h2>
            <span>2</span> Le jour et l&apos;heure
          </h2>
          {tooLong ? (
            <p className={styles.muted}>
              Ces prestations représentent environ {duration(minutes)} de travail, plus qu&apos;une journée : appelez Enzo au{' '}
              <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a> pour les organiser sur deux rendez-vous, ou retirez une prestation.
            </p>
          ) : !ready ? (
            <p className={styles.muted}>Choisissez d&apos;abord vos prestations{needsSize ? ' et le véhicule' : ''}.</p>
          ) : !slotsByDay ? (
            <p className={styles.muted}>Chargement des disponibilités…</p>
          ) : (
            <>
              <div className={styles.days}>
                {days.map((d) => {
                  const n = slotsByDay.get(isoDay(d))?.length || 0
                  const on = day && isoDay(day) === isoDay(d)
                  return (
                    <button
                      type="button"
                      key={isoDay(d)}
                      className={`${styles.day} ${on ? styles.on : ''}`}
                      disabled={!n}
                      onClick={() => {
                        setDay(d)
                        setSlot(null)
                      }}
                    >
                      <em>{d.toLocaleDateString('fr-FR', { weekday: 'short' }).replace('.', '')}</em>
                      <strong>{d.getDate()}</strong>
                      <span>{n ? `${n} créneau${n > 1 ? 'x' : ''}` : 'complet'}</span>
                    </button>
                  )
                })}
              </div>
              {day && (
                <div className={styles.times}>
                  {daySlots.length === 0 ? (
                    <p className={styles.muted}>Plus de créneau ce jour-là.</p>
                  ) : (
                    daySlots.map((s) => (
                      <button type="button" key={s.toISOString()} className={`${styles.time} ${slot && slot.getTime() === s.getTime() ? styles.on : ''}`} onClick={() => setSlot(s)}>
                        {hhmm(s)}
                      </button>
                    ))
                  )}
                </div>
              )}
              <p className={styles.note}>Nous venons chez vous ou sur votre lieu de travail, dans un rayon de {CONTACT.radiusKm} km autour d&apos;{CONTACT.city}.</p>
            </>
          )}
        </li>

        <li className={`${styles.step} ${!slot ? styles.locked : ''}`}>
          <h2>
            <span>3</span> Vos coordonnées
          </h2>
          {!slot ? (
            <p className={styles.muted}>Choisissez un créneau pour continuer.</p>
          ) : (
            <>
              <div className={styles.grid}>
                <label>
                  Prénom et nom
                  <input required value={form.name} onChange={(e) => set('name', e.target.value)} autoComplete="name" maxLength={80} />
                </label>
                <label>
                  Téléphone
                  <input required type="tel" inputMode="tel" value={form.phone} onChange={(e) => set('phone', e.target.value)} autoComplete="tel" maxLength={20} />
                </label>
                <label className={styles.full}>
                  Adresse où se trouve le véhicule
                  <AddressAutocomplete
                    required
                    value={form.address}
                    onChange={(v) => set('address', v)}
                    onSelect={(it) => setForm((f) => ({ ...f, address: it.address || it.label, city: it.city || f.city }))}
                    autoComplete="street-address"
                    placeholder="Tapez votre adresse puis choisissez-la"
                  />
                </label>
                <label>
                  Ville
                  <input required value={form.city} onChange={(e) => set('city', e.target.value)} autoComplete="address-level2" placeholder="Angers" maxLength={120} />
                </label>
                <label>
                  Véhicule (modèle)
                  <input value={form.vehicle} onChange={(e) => set('vehicle', e.target.value)} placeholder="Ex. Peugeot 3008" maxLength={120} />
                </label>
                <label>
                  Email (facultatif)
                  <input type="email" value={form.email} onChange={(e) => set('email', e.target.value)} autoComplete="email" maxLength={254} />
                </label>
                <label>
                  Code parrain (facultatif)
                  <input value={form.ref} onChange={(e) => set('ref', e.target.value.toUpperCase())} maxLength={12} />
                </label>
                <label className={styles.full}>
                  Précisions (facultatif)
                  <textarea rows={3} value={form.notes} onChange={(e) => set('notes', e.target.value)} placeholder="Poils d'animaux, taches, code portail, prise électrique…" maxLength={1000} />
                </label>
                <label className={`${styles.full} ${styles.check}`}>
                  <input type="checkbox" checked={Boolean(form.consent)} onChange={(e) => set('consent', e.target.checked)} />
                  <span>J&apos;accepte de recevoir par SMS une demande d&apos;avis après la prestation et un rappel d&apos;entretien. Désinscription à tout moment (STOP).</span>
                </label>
              </div>
            </>
          )}
        </li>
      </ol>

      <aside className={styles.summary} aria-live="polite">
        <p className={styles.sumTitle}>Votre réservation</p>
        <dl>
          {lines.length === 0 && (
            <div>
              <dt>Prestations</dt>
              <dd>—</dd>
            </div>
          )}
          {lines.map((l) => (
            <div key={l.id}>
              <dt>
                {l.short}
                {l.discount > 0 && ` (−${l.discount} %)`}
              </dt>
              <dd>{l.price === null ? 'selon le véhicule' : euros(l.price)}</dd>
            </div>
          ))}
          {lines.length > 0 && (
            <div>
              <dt>Durée prévue</dt>
              <dd>{duration(minutes)}</dd>
            </div>
          )}
          <div>
            <dt>Créneau</dt>
            <dd>{slot ? `${slot.toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' })} à ${hhmm(slot)}` : '—'}</dd>
          </div>
          <div>
            <dt>À partir de</dt>
            <dd>{price !== null ? euros(price) : lines.length ? 'selon le véhicule' : '—'}</dd>
          </div>
        </dl>
        <p className={styles.sumNote}>Prix de départ, confirmé selon l&apos;état du véhicule · déplacement compris · paiement après la prestation · annulation gratuite en nous prévenant.</p>
        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}
        <button type="submit" className="btn btn-cta btn-block" disabled={!slot || state !== 'idle'}>
          {state === 'sending' ? 'Réservation…' : state === 'done' ? 'Réservé !' : 'Confirmer la réservation'}
        </button>
        <p className={styles.sumNote}>
          Une question ? <a href={`tel:${CONTACT.phoneTel}`}>{CONTACT.phoneDisplay}</a>
        </p>
      </aside>
    </form>
  )
}
