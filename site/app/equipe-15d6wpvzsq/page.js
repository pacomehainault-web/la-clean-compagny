'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import styles from './admin.module.css'
import board from './board.module.css'
import { getSupabase } from '@/lib/supabaseClient'
import { BASE_PATH, CLIENT_STATUSES, STATUS_LABEL, addDays, clientFromLead, toCsv, toDateInput, taskGroup, formatDayLabel, formatTime, defaultMinutes, stockCategory, setTravelBuffer, setReferralGoal, setVatRate, docLinesFromLead, isNewReview } from './_lib/crm'
import { docAmounts, folderOf, displayNumber, DOC_LABEL, frDate } from '@/lib/invoice'
import Overview from './_components/Overview'
import Pipeline from './_components/Pipeline'
import Planning from './_components/Planning'
import Clients from './_components/Clients'
import Documents from './_components/Documents'
import Reviews from './_components/Reviews'
import Stats from './_components/Stats'
import Settings from './_components/Settings'
import LeadSheet from './_components/LeadSheet'
import AddLead from './_components/AddLead'
import QuickAdd from './_components/QuickAdd'
import Tasks from './_components/Tasks'
import { Inbox, InboxButton, WhoPicker } from './_components/TeamInbox'
import Cash from './_components/Cash'
import { CompleteRdv, MoveRdv, GoRdv, AskReview } from './_components/RdvActions'
import Visit from './_components/Visit'
import Fidelite from './_components/Fidelite'
import Partners from './_components/Partners'
import Stock, { lowStock } from './_components/Stock'
import Content from './_components/Content'
import Audit from './_components/Audit'
import { useForecast } from './_lib/geo'
import { Icon } from './_components/Icon'
import { pushState, syncPush } from './_lib/push'
import { compressImage } from './_lib/media'
import { getMe, saveMe, isMine } from './_lib/team'

// Espace équipe La Clean Compagny : prospects, planning, devis/factures, avis,
// statistiques (site + Google) et réglages. Connexion par mot de passe commun
// (compte Supabase equipe@lacleancompagny.com, créé dans le tableau de bord
// Supabase) ; l'accès aux données est verrouillé par les règles RLS (table team).

const TEAM_EMAIL = 'equipe@lacleancompagny.com'

const VIEWS = [
  { id: 'accueil', label: 'Accueil', icon: 'home' },
  { id: 'prospects', label: 'Prospects', icon: 'users' },
  { id: 'planning', label: 'Planning', icon: 'calendar' },
  { id: 'taches', label: 'Tâches & objectifs', short: 'Tâches', icon: 'check' },
  { id: 'caisse', label: 'Caisse', icon: 'euro' },
  { id: 'fidelite', label: 'Fidélité', icon: 'gift' },
  { id: 'contenu', label: 'Contenu Insta / Google', short: 'Contenu', icon: 'spark' },
  { id: 'partenaires', label: 'Garages partenaires', short: 'Garages', icon: 'building' },
  { id: 'stock', label: 'Stock produits', short: 'Stock', icon: 'box' },
  { id: 'documents', label: 'Devis & factures', short: 'Factures', icon: 'file' },
  { id: 'clients', label: 'Clients', icon: 'star' },
  { id: 'avis', label: 'Avis Google', icon: 'message' },
  { id: 'stats', label: 'Statistiques', icon: 'chart' },
  { id: 'audit', label: 'Audit SEO / IA', short: 'Audit', icon: 'search' },
  { id: 'reglages', label: 'Réglages', icon: 'settings' },
]
const MOBILE_MAIN = ['accueil', 'planning', 'prospects']
const MOBILE_LEFT = ['accueil', 'planning']

const in3Days = () => {
  const d = addDays(new Date(), 3)
  d.setHours(9, 0, 0, 0)
  return d.toISOString()
}

export default function TeamDashboard() {
  const supabase = useMemo(() => getSupabase(), [])
  const [session, setSession] = useState(null)
  const [authReady, setAuthReady] = useState(false)
  const [allowed, setAllowed] = useState(null)
  const [memberName, setMemberName] = useState('')
  const [password, setPassword] = useState('')
  const [showPwd, setShowPwd] = useState(false)
  const [loginState, setLoginState] = useState('idle')

  const [leads, setLeads] = useState([])
  const [jobs, setJobs] = useState([])
  const [docs, setDocs] = useState([])
  const [reviews, setReviews] = useState([])
  const [stats, setStats] = useState([])
  const [syncInfo, setSyncInfo] = useState(null)
  const [syncing, setSyncing] = useState(false)
  const [views, setViews] = useState([])
  const [settings, setSettings] = useState(null)
  const [tasks, setTasks] = useState([])
  const [goals, setGoals] = useState([])
  const [events, setEvents] = useState([])
  const [inbox, setInbox] = useState(null) // cloche ouverte : nouveautés non lues à l'ouverture
  // La base a-t-elle les tâches partagées et les objectifs (migration 20261230) ?
  const [boardReady, setBoardReady] = useState(true)
  // Le compte est commun : chacun indique une fois sur son appareil qui il est.
  const [me, setMe] = useState(getMe)
  const [expenses, setExpenses] = useState([])
  const [photos, setPhotos] = useState([])
  const [products, setProducts] = useState([])
  const [subs, setSubs] = useState([])
  const [cars, setCars] = useState([])
  const [going, setGoing] = useState(null)
  const [visitingId, setVisitingId] = useState(null)
  const fc = useForecast()
  const [quick, setQuick] = useState(null)
  const [completing, setCompleting] = useState(null)
  const [moving, setMoving] = useState(null)
  const [reviewingId, setReviewingId] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [toast, setToast] = useState('')
  const [lastSync, setLastSync] = useState(null)

  // Ouverture depuis une notification (ex. « Nouvel avis » → ?vue=avis).
  const [view, setView] = useState(() => {
    if (typeof window === 'undefined') return 'accueil'
    const v = new URLSearchParams(window.location.search).get('vue')
    return v && VIEWS.some((x) => x.id === v) ? v : 'accueil'
  })
  useEffect(() => {
    if (window.location.search.includes('vue=')) window.history.replaceState(null, '', window.location.pathname)
  }, [])
  const [statsTab, setStatsTab] = useState('activite')
  const [moreOpen, setMoreOpen] = useState(false)
  const [openId, setOpenId] = useState(null)
  const [openDocId, setOpenDocId] = useState(null)
  const [adding, setAdding] = useState(false)
  const [hideTests, setHideTests] = useState(true)
  const [pushNudge, setPushNudge] = useState(false)

  // ---------- Authentification ----------
  useEffect(() => {
    supabase.auth.getSession().then(({ data }) => {
      setSession(data.session)
      setAuthReady(true)
    })
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s))
    return () => sub.subscription.unsubscribe()
  }, [supabase])

  const load = useCallback(async () => {
    setLoading(true)
    const since = toDateInput(addDays(new Date(), -120).toISOString())
    const [l, j, d, r, st, pv, se, tk, ex, ph, pr, sb, sl, gc, gl, ev] = await Promise.all([
      supabase.from('leads').select('*').order('created_at', { ascending: false }).limit(2000),
      supabase.from('jobs').select('*').order('done_at', { ascending: false }).limit(5000),
      supabase.from('documents').select('*').order('created_at', { ascending: false }).limit(2000),
      supabase.from('google_reviews').select('*').limit(1000),
      supabase.from('stats_daily').select('*').gte('day', since).limit(20000),
      supabase.from('page_views').select('*').gte('day', since).limit(20000),
      supabase.from('settings').select('*').eq('id', 1).maybeSingle(),
      supabase.from('tasks').select('*').order('created_at', { ascending: false }).limit(1000),
      supabase.from('expenses').select('*').order('spent_on', { ascending: false }).limit(5000),
      supabase.from('photos').select('*').order('created_at', { ascending: true }).limit(5000),
      supabase.from('products').select('*').order('name').limit(500),
      supabase.from('subscriptions').select('*').order('created_at', { ascending: false }).limit(1000),
      supabase.from('sync_log').select('*').order('at', { ascending: false }).limit(1),
      supabase.from('garage_cars').select('*').order('done_on', { ascending: false }).limit(10000),
      supabase.from('goals').select('*').order('created_at', { ascending: false }).limit(500),
      supabase.from('team_events').select('*').order('created_at', { ascending: false }).limit(100),
    ])
    setLoading(false)
    if (l.error || j.error) {
      setError('Impossible de charger les données. Vérifiez la connexion.')
      return
    }
    setError('')
    setLeads(l.data || [])
    setJobs(j.data || [])
    setDocs(d.data || [])
    setReviews(r.data || [])
    setStats(st.data || [])
    setViews(pv.data || [])
    setSettings(se.data || null)
    setTasks(tk.data || [])
    setExpenses(ex.data || [])
    setPhotos(ph.data || [])
    setProducts(pr.data || [])
    setSubs(sb.data || [])
    setSyncInfo(sl.data?.[0] || null)
    setCars(gc.data || [])
    // Table absente de la base = migration pas encore lancée (une coupure réseau ne compte pas).
    setBoardReady(![gl, ev].some((x) => ['PGRST205', '42P01'].includes(x.error?.code)))
    if (gl.data) setGoals(gl.data)
    if (ev.data) setEvents(ev.data)
    setLastSync(new Date())
  }, [supabase])

  useEffect(() => {
    if (!session) return
    let cancelled = false
    supabase
      .from('team')
      .select('name, email')
      .then(({ data }) => {
        if (cancelled) return
        const ok = Boolean(data && data.length)
        setAllowed(ok)
        if (ok) {
          const me = data.find((m) => m.email === session.user.email) || data[0]
          setMemberName(me.name === 'Équipe' ? '' : me.name)
          load()
        }
      })
    return () => {
      cancelled = true
    }
  }, [session, supabase, load])

  useEffect(() => {
    if (!allowed) return
    const t = setInterval(load, 60000)
    const onFocus = () => document.visibilityState === 'visible' && load()
    document.addEventListener('visibilitychange', onFocus)
    return () => {
      clearInterval(t)
      document.removeEventListener('visibilitychange', onFocus)
    }
  }, [allowed, load])

  // Notifications natives : garde l'abonnement de l'appareil à jour et propose de l'activer s'il ne l'est pas.
  useEffect(() => {
    if (allowed) syncPush(supabase)
  }, [allowed, supabase])

  useEffect(() => {
    if (!allowed || view !== 'accueil') return
    let cancelled = false
    pushState().then((s) => {
      let dismissed = false
      try {
        dismissed = localStorage.getItem('lcc-push-nudge') === 'off'
      } catch {}
      if (!cancelled) setPushNudge(!dismissed && (s === 'ready' || s === 'ios-browser'))
    })
    return () => {
      cancelled = true
    }
  }, [allowed, view])

  function pickMe(name) {
    saveMe(name)
    setMe(name)
    syncPush(supabase) // rattache les notifications de cet appareil à cette personne
    flash(`C'est noté, ${name} !`)
  }

  function hidePushNudge() {
    setPushNudge(false)
    try {
      localStorage.setItem('lcc-push-nudge', 'off')
    } catch {}
  }

  useEffect(() => {
    const n = leads.filter((l) => l.status === 'nouveau' && l.source !== 'test').length
    document.title = n ? `(${n}) Espace équipe` : 'Espace équipe'
  }, [leads])

  function flash(msg) {
    setToast(msg)
    setTimeout(() => setToast(''), 2600)
  }

  function goTo(v, sub) {
    if (v === 'stats' && sub) setStatsTab(sub)
    if (v === 'planning' && sub) {
      try {
        localStorage.setItem('lcc-planning', sub)
      } catch {}
    }
    setView(v)
    setMoreOpen(false)
    window.scrollTo({ top: 0 })
  }

  async function login(e) {
    e.preventDefault()
    setLoginState('sending')
    const { error: err } = await supabase.auth.signInWithPassword({ email: TEAM_EMAIL, password })
    setPassword('')
    setLoginState(err ? 'error' : 'idle')
  }

  // ---------- Opérations : prospects ----------
  const author = session?.user?.email || null

  const logActivity = useCallback(
    async (leadId, kind, content) => {
      await supabase.from('activities').insert({ lead_id: leadId, kind, content, author })
    },
    [supabase, author]
  )

  const updateLead = useCallback(
    async (lead, changes, { silent = false } = {}) => {
      const next = { ...changes }
      if (next.status === 'avis_recu') next.review_done = true
      // Relances programmées automatiquement selon l'étape.
      if (next.status && next.status !== lead.status) {
        if (next.status === 'devis_envoye' && !('next_followup_at' in next) && !lead.next_followup_at) next.next_followup_at = in3Days()
        if (['reserve', 'perdu', 'fait', 'avis_recu'].includes(next.status) && !('next_followup_at' in next)) next.next_followup_at = null
      }
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, ...next, updated_at: new Date().toISOString() } : l)))
      const { error: err } = await supabase.from('leads').update(next).eq('id', lead.id)
      if (err) {
        setError("La modification n'a pas été enregistrée. Actualisez la page.")
        load()
        return false
      }
      if (next.status && next.status !== lead.status) {
        await logActivity(lead.id, 'statut', `${STATUS_LABEL[lead.status]} → ${STATUS_LABEL[next.status]}`)
        if (next.next_followup_at && next.status === 'devis_envoye') flash('Relance programmée dans 3 jours')
        else if (!silent) flash('Enregistré')
      } else if (!silent) flash('Enregistré')
      return true
    },
    [supabase, load, logActivity]
  )

  const addLead = useCallback(
    async (data) => {
      const { data: row, error: err } = await supabase.from('leads').insert(data).select().single()
      if (err) {
        setError("Le prospect n'a pas pu être ajouté.")
        return null
      }
      await logActivity(row.id, 'creation', `Ajouté à la main (${data.source})`)
      setLeads((prev) => [row, ...prev])
      flash('Prospect ajouté')
      return row
    },
    [supabase, logActivity]
  )

  const addJob = useCallback(
    async (lead, job) => {
      const { data: row, error: err } = await supabase.from('jobs').insert({ ...job, lead_id: lead.id }).select().single()
      if (err) {
        setError("La prestation n'a pas pu être enregistrée.")
        return false
      }
      setJobs((prev) => [row, ...prev])
      await logActivity(lead.id, 'prestation', `${job.service} – ${job.amount} €`)
      if (!CLIENT_STATUSES.includes(lead.status)) {
        await updateLead(lead, { status: 'fait', next_followup_at: null }, { silent: true })
      }
      flash('Prestation enregistrée')
      return true
    },
    [supabase, logActivity, updateLead]
  )

  const deleteJob = useCallback(
    async (job) => {
      setJobs((prev) => prev.filter((j) => j.id !== job.id))
      const { error: err } = await supabase.from('jobs').delete().eq('id', job.id)
      if (err) {
        setError("La prestation n'a pas pu être supprimée.")
        load()
      }
    },
    [supabase, load]
  )

  const deleteLead = useCallback(
    async (lead) => {
      setLeads((prev) => prev.filter((l) => l.id !== lead.id))
      setJobs((prev) => prev.filter((j) => j.lead_id !== lead.id))
      setOpenId(null)
      const { error: err } = await supabase.from('leads').delete().eq('id', lead.id)
      if (err) {
        setError("La fiche n'a pas pu être supprimée.")
        load()
      } else flash('Fiche supprimée')
    },
    [supabase, load]
  )

  // ---------- Opérations : rendez-vous ----------
  const createRdv = useCallback(
    async ({ lead: existing, first_name, phone, notes, ...fields }) => {
      const when = `${formatDayLabel(fields.appointment_at).toLowerCase()} à ${formatTime(fields.appointment_at)}`
      if (existing) {
        const changes = { ...fields, status: 'reserve', next_followup_at: null, track_stage: null, eta_at: null }
        if (notes) changes.notes = [existing.notes, notes].filter(Boolean).join('\n')
        const ok = await updateLead(existing, changes, { silent: true })
        if (!ok) return null
        await logActivity(existing.id, 'note', `RDV ajouté : ${when}`)
        flash('RDV ajouté')
        return { ...existing, ...changes }
      }
      const { data: row, error: err } = await supabase
        .from('leads')
        .insert({ first_name, phone, notes, ...fields, source: fields.partner ? 'partenaire' : 'autre', status: 'reserve' })
        .select()
        .single()
      if (err) {
        setError("Le RDV n'a pas pu être ajouté. Vérifiez le nom et le téléphone.")
        return null
      }
      await logActivity(row.id, 'creation', `RDV ajouté directement : ${when}`)
      setLeads((prev) => [row, ...prev])
      flash('RDV ajouté')
      return row
    },
    [supabase, updateLead, logActivity]
  )

  const askedReview = useCallback(
    async (lead) => {
      const cur = leads.find((l) => l.id === lead.id) || lead
      if (cur.review_done) return
      await updateLead(cur, { status: 'avis_demande', review_requested_at: new Date().toISOString() }, { silent: true })
    },
    [leads, updateLead]
  )

  const moveRdv = useCallback(
    async (lead, changes) => {
      const ok = await updateLead(lead, changes, { silent: true })
      if (ok) {
        await logActivity(lead.id, 'note', `RDV déplacé : ${formatDayLabel(changes.appointment_at).toLowerCase()} à ${formatTime(changes.appointment_at)}`)
        flash('RDV déplacé')
      }
      return ok
    },
    [updateLead, logActivity]
  )

  const updateJob = useCallback(
    async (job, changes) => {
      setJobs((prev) => prev.map((j) => (j.id === job.id ? { ...j, ...changes } : j)))
      const { error: err } = await supabase.from('jobs').update(changes).eq('id', job.id)
      if (err) {
        setError("L'encaissement n'a pas été enregistré.")
        load()
      } else flash('Enregistré')
    },
    [supabase, load]
  )

  // ---------- Opérations : tâches et dépenses ----------
  // Tâches et objectifs fonctionnent pareil ; la base prévient l'autre personne toute seule.
  const addToBoard = useCallback(
    async (table, item) => {
      // Sans destinataire précisé, c'est pour soi. Base pas à jour : on garde la tâche simple.
      const row = boardReady ? { assignee: me || null, ...item, created_by: me || null, last_by: me || null } : { title: item.title, due_on: item.due_on || null }
      const { data, error: err } = await supabase
        .from(table)
        .insert(table === 'tasks' ? { ...row, author } : row)
        .select()
        .single()
      if (err) {
        setError(table === 'tasks' ? "La tâche n'a pas pu être ajoutée." : "L'objectif n'a pas pu être ajouté.")
        return false
      }
      ;(table === 'tasks' ? setTasks : setGoals)((prev) => [data, ...prev])
      flash(table === 'tasks' ? 'Tâche ajoutée' : 'Objectif ajouté')
      return true
    },
    [supabase, author, me, boardReady]
  )

  const updateOnBoard = useCallback(
    async (table, item, changes) => {
      const next = boardReady ? { ...changes, last_by: me || null } : changes
      ;(table === 'tasks' ? setTasks : setGoals)((prev) => prev.map((x) => (x.id === item.id ? { ...x, ...next } : x)))
      const { error: err } = await supabase.from(table).update(next).eq('id', item.id)
      if (err) {
        setError("La modification n'a pas été enregistrée.")
        load()
        return false
      }
      return true
    },
    [supabase, load, me, boardReady]
  )

  const toggleOnBoard = useCallback(
    (table, item) => updateOnBoard(table, item, { done: !item.done, done_at: item.done ? null : new Date().toISOString() }),
    [updateOnBoard]
  )

  const deleteFromBoard = useCallback(
    async (table, item) => {
      if (!window.confirm(`Supprimer « ${item.title} » ?`)) return
      ;(table === 'tasks' ? setTasks : setGoals)((prev) => prev.filter((x) => x.id !== item.id))
      const { error: err } = await supabase.from(table).delete().eq('id', item.id)
      if (err) {
        setError("La suppression n'a pas été enregistrée.")
        load()
      }
    },
    [supabase, load]
  )

  const addTask = useCallback((task) => addToBoard('tasks', task), [addToBoard])
  const toggleTask = useCallback((task) => toggleOnBoard('tasks', task), [toggleOnBoard])

  const readEvents = useCallback(
    async (ids) => {
      if (!ids.length) return
      const read_at = new Date().toISOString()
      setEvents((prev) => prev.map((e) => (ids.includes(e.id) ? { ...e, read_at } : e)))
      const { error: err } = await supabase.from('team_events').update({ read_at }).in('id', ids)
      if (err) load()
    },
    [supabase, load]
  )

  const addExpense = useCallback(
    async (exp) => {
      const { data: row, error: err } = await supabase.from('expenses').insert(exp).select().single()
      if (err) {
        setError("La dépense n'a pas pu être ajoutée.")
        return false
      }
      setExpenses((prev) => [row, ...prev])
      flash('Dépense ajoutée')
      return true
    },
    [supabase]
  )

  const deleteExpense = useCallback(
    async (exp) => {
      if (!window.confirm(`Supprimer la dépense « ${exp.label} » ?`)) return
      setExpenses((prev) => prev.filter((e) => e.id !== exp.id))
      const { error: err } = await supabase.from('expenses').delete().eq('id', exp.id)
      if (err) {
        setError("La dépense n'a pas pu être supprimée.")
        load()
      } else flash('Dépense supprimée')
    },
    [supabase, load]
  )

  // ---------- Opérations : devis et factures ----------
  const createDoc = useCallback(
    async (kind, lead, base = null) => {
      const { data: number, error: numErr } = await supabase.rpc('next_document_number', { p_kind: kind })
      if (numErr) {
        setError('Numéro de document indisponible, réessayez.')
        return null
      }
      const biz = settings?.business || {}
      const today = toDateInput(new Date().toISOString())
      const lines = base?.lines || docLinesFromLead(lead)
      const client = base?.client || clientFromLead(lead)
      const vat_rate = base && 'vat_rate' in base ? base.vat_rate : biz.vat_rate ?? null
      const discount_pct = Number(base?.discount_pct) || 0
      const a = docAmounts({ lines, vat_rate, discount_pct })
      const row = {
        kind,
        number,
        lead_id: lead?.id || base?.lead_id || null,
        client,
        lines,
        vat_rate,
        discount_pct,
        total: a.ttc,
        total_ht: a.ht,
        issued_at: today,
        delivery_on: base?.delivery_on || (lead?.appointment_at ? toDateInput(lead.appointment_at) : today),
        payment_terms: base?.payment_terms || biz.payment_terms || 'immédiat',
        due_at: kind === 'devis' ? toDateInput(addDays(new Date(), 30).toISOString()) : today,
        notes: base?.notes || null,
        source_id: base?.id || null,
        folder: folderOf(client),
      }
      const { data, error: err } = await supabase.from('documents').insert(row).select().single()
      if (err) {
        setError("Le document n'a pas pu être créé.")
        return null
      }
      setDocs((prev) => [data, ...prev])
      flash(kind === 'devis' ? `Devis ${number} créé` : `${DOC_LABEL[kind]} créé${kind === 'facture' ? 'e' : ''} (brouillon)`)
      return data
    },
    [supabase, settings]
  )

  const updateDoc = useCallback(
    async (doc, changes, { silent = false } = {}) => {
      setDocs((prev) => prev.map((d) => (d.id === doc.id ? { ...d, ...changes } : d)))
      const { data: saved, error: err } = await supabase.from('documents').update(changes).eq('id', doc.id).select().single()
      if (err) {
        setError(
          String(err.message || '').includes('facture_validee')
            ? 'Une facture validée ne se modifie plus : faites un avoir pour l’annuler.'
            : "Le document n'a pas été enregistré."
        )
        load()
        return false
      }
      // La base attribue le numéro définitif à la validation : on récupère la version enregistrée.
      setDocs((prev) => prev.map((d) => (d.id === doc.id ? saved : d)))
      // Avoir validé : la facture d'origine passe en « Annulée ».
      if (doc.kind === 'avoir' && doc.status === 'brouillon' && changes.status && changes.status !== 'brouillon' && doc.source_id) {
        await supabase.from('documents').update({ status: 'annule' }).eq('id', doc.source_id)
        setDocs((prev) => prev.map((d) => (d.id === doc.source_id ? { ...d, status: 'annule' } : d)))
      }
      // Le devis fait avancer la fiche du prospect.
      const lead = doc.lead_id ? leads.find((l) => l.id === doc.lead_id) : null
      if (lead && changes.status && doc.kind === 'devis') {
        const total = changes.total_ht ?? doc.total_ht ?? changes.total ?? doc.total
        if (changes.status === 'envoye' && ['nouveau', 'contacte'].includes(lead.status))
          await updateLead(lead, { status: 'devis_envoye', quoted_price: total }, { silent: true })
        if (changes.status === 'accepte' && ['nouveau', 'contacte', 'devis_envoye'].includes(lead.status))
          await updateLead(lead, { status: 'reserve', quoted_price: total }, { silent: true })
        if (changes.status === 'refuse' && !CLIENT_STATUSES.includes(lead.status))
          await updateLead(lead, { status: 'perdu', lost_reason: 'Devis refusé' }, { silent: true })
      }
      if (lead && changes.status) await logActivity(lead.id, 'note', `${DOC_LABEL[doc.kind]} ${displayNumber(saved)} : ${changes.status}`)
      if (!silent) flash(saved.number !== doc.number ? `${DOC_LABEL[doc.kind]} n° ${saved.number} validée` : 'Enregistré')
      return saved
    },
    [supabase, load, leads, updateLead, logActivity]
  )

  const deleteDoc = useCallback(
    async (doc) => {
      setDocs((prev) => prev.filter((d) => d.id !== doc.id))
      setCars((prev) => prev.map((c) => (c.doc_id === doc.id ? { ...c, doc_id: null } : c)))
      setOpenDocId(null)
      const { error: err } = await supabase.from('documents').delete().eq('id', doc.id)
      if (err) {
        setError("Le document n'a pas pu être supprimé.")
        load()
      } else flash('Document supprimé')
    },
    [supabase, load]
  )

  const convertDoc = useCallback(
    async (devis) => {
      if (devis.status !== 'accepte') await updateDoc(devis, { status: 'accepte' }, { silent: true })
      const lead = devis.lead_id ? leads.find((l) => l.id === devis.lead_id) : null
      const facture = await createDoc('facture', lead, devis)
      if (facture) setOpenDocId(facture.id)
    },
    [updateDoc, createDoc, leads]
  )

  // Annuler une facture validée : avoir du même montant (à valider ensuite).
  const createAvoir = useCallback(
    async (facture) => {
      const lead = facture.lead_id ? leads.find((l) => l.id === facture.lead_id) : null
      const avoir = await createDoc('avoir', lead, {
        ...facture,
        notes: `Avoir sur la facture n° ${facture.number} du ${frDate(facture.issued_at)}.`,
        id: facture.id,
      })
      if (avoir) setOpenDocId(avoir.id)
    },
    [createDoc, leads]
  )

  const syncGoogle = useCallback(async () => {
    setSyncing(true)
    const { error: err } = await supabase.functions.invoke('google-sync', { body: {} })
    setSyncing(false)
    if (err) setError("Le relevé Google n'a pas pu être lancé.")
    else flash('Relevé Google terminé')
    load()
  }, [supabase, load])

  // ---------- Garages partenaires : voitures scannées ----------
  const addCar = useCallback(
    async (row, file) => {
      let photo_path = null
      if (file) {
        try {
          const blob = await compressImage(file, 1400, 0.8)
          const slug = row.partner.toLowerCase().normalize('NFD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') || 'garage'
          const rand = (crypto.randomUUID?.() || String(Date.now()) + Math.random().toString(36).slice(2)).replace(/-/g, '')
          const path = `garages/${slug}/${row.done_on}/${rand}.jpg`
          const up = await supabase.storage.from('photos').upload(path, blob, { contentType: 'image/jpeg', upsert: false })
          if (!up.error) photo_path = path
        } catch {}
      }
      const { data, error: err } = await supabase
        .from('garage_cars')
        .insert({ ...row, photo_path, author })
        .select()
        .single()
      if (err) {
        setError("La voiture n'a pas pu être enregistrée. Réessayez.")
        return null
      }
      setCars((prev) => [data, ...prev])
      return data
    },
    [supabase, author]
  )

  const updateCar = useCallback(
    async (car, changes) => {
      const { data, error: err } = await supabase.from('garage_cars').update(changes).eq('id', car.id).select().single()
      if (err) {
        setError("La modification n'a pas été enregistrée.")
        return false
      }
      setCars((prev) => prev.map((c) => (c.id === car.id ? data : c)))
      flash('Enregistré')
      return true
    },
    [supabase]
  )

  const deleteCar = useCallback(
    async (car) => {
      const { error: err } = await supabase.from('garage_cars').delete().eq('id', car.id)
      if (err) {
        setError("La voiture n'a pas pu être supprimée.")
        return false
      }
      if (car.photo_path) supabase.storage.from('photos').remove([car.photo_path]).then(() => {})
      setCars((prev) => prev.filter((c) => c.id !== car.id))
      flash('Voiture supprimée')
      return true
    },
    [supabase]
  )

  // Devis ou facture d'un garage à partir des voitures de la période (la facture marque les voitures comme facturées).
  const makeGarageDoc = useCallback(
    async (kind, partner, list, lines, notes) => {
      const doc = await createDoc(kind, null, { lines, client: { company: partner, name: '' }, notes })
      if (!doc) return
      if (kind === 'facture') {
        const ids = list.map((c) => c.id)
        const { error: err } = await supabase.from('garage_cars').update({ doc_id: doc.id }).in('id', ids)
        if (!err) setCars((prev) => prev.map((c) => (ids.includes(c.id) ? { ...c, doc_id: doc.id } : c)))
      }
      setOpenDocId(doc.id)
      setView('documents')
      window.scrollTo({ top: 0 })
    },
    [createDoc, supabase]
  )

  const markPaid = useCallback(
    async (doc) => {
      const today = toDateInput(new Date().toISOString())
      const ok = await updateDoc(doc, { status: 'paye', paid_at: today }, { silent: true })
      if (!ok) return
      const lead = doc.lead_id ? leads.find((l) => l.id === doc.lead_id) : null
      // Le paiement compte dans le CA : on enregistre la prestation si elle ne l'est pas déjà.
      if (lead && !jobs.some((j) => j.lead_id === lead.id && Number(j.amount) === Number(doc.total))) {
        await addJob(lead, { done_at: today, service: doc.lines?.[0]?.label || 'Prestation', amount: Number(doc.total), notes: `Facture ${doc.number}` })
      } else flash('Facture payée')
    },
    [updateDoc, leads, jobs, addJob]
  )

  const completeRdv = useCallback(
    async (lead, { amount, payment_method, discount = 0, invoice = true, plate = null, unit_ht = null, discount_pct = 0 }) => {
      const done_at = toDateInput(lead.appointment_at || new Date().toISOString())
      const service = lead.service || 'Prestation'
      const { data: row, error: err } = await supabase
        .from('jobs')
        .insert({
          lead_id: lead.id,
          done_at,
          service,
          amount,
          payment_method,
          minutes: Number(lead.duration_min) || defaultMinutes(lead.service),
          partner: lead.partner || null,
          plate: plate || lead.plate || null,
          discount: discount || 0,
        })
        .select()
        .single()
      if (err) {
        setError("La prestation n'a pas pu être enregistrée.")
        return null
      }
      setJobs((prev) => [row, ...prev])
      // RDV garage : la voiture rejoint la liste du garage (facture groupée).
      if (lead.partner) {
        const { data: car } = await supabase
          .from('garage_cars')
          .insert({ partner: lead.partner, plate: plate || lead.plate || 'SANS PLAQUE', model: lead.vehicle || null, prep: 'autre', price: Number(unit_ht ?? amount) || 0, done_on: done_at, notes: service, author })
          .select()
          .single()
        if (car) setCars((prev) => [car, ...prev])
      }
      await logActivity(lead.id, 'prestation', `${row.service} – ${amount} €${discount ? ` (remise fidélité ${discount} €)` : ''}`)
      const leadChanges = { status: lead.review_done ? 'avis_recu' : 'fait', track_stage: 'termine', eta_at: null }
      if (plate && plate !== lead.plate) leadChanges.plate = plate
      await updateLead(lead, leadChanges, { silent: true })

      // Facture automatique (les garages partenaires ont leur facture mensuelle groupée).
      let invoiceNumber = null
      if (invoice && amount > 0 && !lead.partner) {
        const full = { ...lead, ...leadChanges, plate: plate || lead.plate }
        const lines = docLinesFromLead(full, unit_ht ?? Number(lead.quoted_price) ?? 0)
        const doc = await createDoc('facture', full, {
          lines,
          client: clientFromLead(full),
          discount_pct: discount_pct || 0,
          delivery_on: done_at,
          notes: discount_pct ? `Remise fidélité de ${discount_pct} % incluse.` : null,
        })
        if (doc) {
          const paid = payment_method !== 'a_encaisser'
          const saved = await updateDoc(doc, paid ? { status: 'paye', paid_at: done_at } : { status: 'envoye' }, { silent: true })
          invoiceNumber = saved?.number || null
        }
      }

      // Stock : consommation de la prestation.
      const cat = stockCategory(service)
      const used = products.filter(
        (p) => Number(p.per_job) > 0 && (p.applies_to === 'tout' || p.applies_to === cat || (cat === 'complet' && ['interieur', 'exterieur'].includes(p.applies_to)))
      )
      const stockAlerts = []
      for (const p of used) {
        const stock = Math.round((Number(p.stock) - Number(p.per_job)) * 100) / 100
        await supabase.from('products').update({ stock }).eq('id', p.id)
        if (Number(p.alert_at) > 0 && stock <= Number(p.alert_at)) stockAlerts.push(p.name)
      }
      if (used.length) setProducts((prev) => prev.map((p) => (used.some((u) => u.id === p.id) ? { ...p, stock: Math.round((Number(p.stock) - Number(p.per_job)) * 100) / 100 } : p)))

      // Formule d'entretien : prochain passage.
      const sub = subs.find((x) => x.lead_id === lead.id && x.active)
      if (sub) {
        const next_on = toDateInput(addDays(new Date(`${done_at}T12:00:00`), sub.every_days).toISOString())
        setSubs((prev) => prev.map((x) => (x.id === sub.id ? { ...x, next_on } : x)))
        await supabase.from('subscriptions').update({ next_on }).eq('id', sub.id)
      }
      flash('Prestation enregistrée')
      return { lead: { ...lead, ...leadChanges }, invoiceNumber, stockAlerts }
    },
    [supabase, logActivity, updateLead, createDoc, updateDoc, products, subs, author]
  )

  // « Je pars » / « Sur place » : met à jour la page de suivi du client.
  const setStage = useCallback(
    async (lead, stage, eta) => {
      const ok = await updateLead(lead, { track_stage: stage, eta_at: eta }, { silent: true })
      if (ok) {
        await logActivity(lead.id, 'note', stage === 'en_route' ? `En route, arrivée prévue ${formatTime(eta)}` : 'Arrivé sur place')
        flash(stage === 'en_route' ? 'Le client voit votre arrivée' : 'Le client voit « nettoyage en cours »')
      }
      return ok
    },
    [updateLead, logActivity]
  )

  const saveCoords = useCallback(
    (lead, coords) => {
      setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, ...coords } : l)))
      supabase.from('leads').update(coords).eq('id', lead.id).then(() => {})
    },
    [supabase]
  )

  const onPhotos = useCallback(({ add, remove }) => {
    if (add) setPhotos((prev) => [...prev, ...add])
    if (remove) setPhotos((prev) => prev.filter((p) => p.id !== remove))
  }, [])

  // ---------- Opérations : formules, stock, duel ----------
  const addSub = useCallback(
    async (row) => {
      const { data, error: err } = await supabase.from('subscriptions').insert(row).select().single()
      if (err) {
        setError("La formule n'a pas pu être créée.")
        return false
      }
      setSubs((prev) => [data, ...prev])
      await logActivity(row.lead_id, 'note', `Formule « ${row.label} » créée (${row.price} € tous les ${row.every_days} j)`)
      flash('Formule créée')
      return true
    },
    [supabase, logActivity]
  )

  const updateSub = useCallback(
    async (sub, changes) => {
      setSubs((prev) => prev.map((x) => (x.id === sub.id ? { ...x, ...changes } : x)))
      const { error: err } = await supabase.from('subscriptions').update(changes).eq('id', sub.id)
      if (err) {
        setError("La formule n'a pas été mise à jour.")
        load()
      } else flash('Enregistré')
    },
    [supabase, load]
  )

  const deleteSub = useCallback(
    async (sub) => {
      setSubs((prev) => prev.filter((x) => x.id !== sub.id))
      const { error: err } = await supabase.from('subscriptions').delete().eq('id', sub.id)
      if (err) {
        setError("La formule n'a pas pu être supprimée.")
        load()
      }
    },
    [supabase, load]
  )

  const addProduct = useCallback(
    async (row) => {
      const { data, error: err } = await supabase.from('products').insert(row).select().single()
      if (err) {
        setError("Le produit n'a pas pu être ajouté.")
        return false
      }
      setProducts((prev) => [...prev, data])
      flash('Produit ajouté')
      return true
    },
    [supabase]
  )

  const updateProduct = useCallback(
    async (prod, changes) => {
      setProducts((prev) => prev.map((x) => (x.id === prod.id ? { ...x, ...changes } : x)))
      const { error: err } = await supabase.from('products').update(changes).eq('id', prod.id)
      if (err) {
        setError("Le produit n'a pas été mis à jour.")
        load()
        return false
      }
      return true
    },
    [supabase, load]
  )

  const deleteProduct = useCallback(
    async (prod) => {
      setProducts((prev) => prev.filter((x) => x.id !== prod.id))
      const { error: err } = await supabase.from('products').delete().eq('id', prod.id)
      if (err) {
        setError("Le produit n'a pas pu être supprimé.")
        load()
      }
    },
    [supabase, load]
  )

  const saveStats = useCallback(
    async (rows) => {
      const { error: err } = await supabase.from('stats_daily').upsert(rows, { onConflict: 'day,source,metric' })
      if (err) {
        setError("Le relevé n'a pas été enregistré.")
        return false
      }
      setStats((prev) => [...prev.filter((x) => !rows.some((r) => r.day === x.day && r.source === x.source && r.metric === x.metric)), ...rows])
      flash('Relevé enregistré')
      return true
    },
    [supabase]
  )

  // ---------- Avis, réglages ----------
  const updateReview = useCallback(
    async (review, changes, { silent = false } = {}) => {
      setReviews((prev) => prev.map((r) => (r.id === review.id ? { ...r, ...changes } : r)))
      const { error: err } = await supabase.from('google_reviews').update(changes).eq('id', review.id)
      if (err) setError("L'avis n'a pas été mis à jour.")
      else if (!silent) flash('Enregistré')
    },
    [supabase]
  )

  const saveSettings = useCallback(
    async (changes) => {
      setSettings((s) => ({ ...s, ...changes }))
      const { error: err } = await supabase
        .from('settings')
        .update({ ...changes, updated_at: new Date().toISOString() })
        .eq('id', 1)
      if (err) {
        setError("Les réglages n'ont pas été enregistrés.")
        return false
      }
      flash('Réglages enregistrés')
      return true
    },
    [supabase]
  )

  async function rpcFlash(name, msg) {
    const { error: err } = await supabase.rpc(name)
    flash(err ? 'Envoi impossible' : msg)
  }

  function exportCsv() {
    const blob = new Blob([toCsv(leads, jobs)], { type: 'text/csv;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `la-clean-prospects-${new Date().toISOString().slice(0, 10)}.csv`
    a.click()
    URL.revokeObjectURL(url)
  }

  // ---------- Écran de connexion ----------
  if (!authReady) {
    return (
      <div className={styles.screen}>
        <p className={styles.center}>Chargement…</p>
      </div>
    )
  }

  if (!session) {
    return (
      <div className={`${styles.screen} ${styles.loginScreen}`}>
        <form className={styles.login} onSubmit={login}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/logo-new.png" alt="La Clean Compagny" className={styles.loginLogo} />
          <h1>Espace équipe</h1>
          <p>Prospects, planning, factures et suivi Google.</p>
          <label htmlFor="team-password">Mot de passe</label>
          <div className={styles.pwdRow}>
            <input
              id="team-password"
              type={showPwd ? 'text' : 'password'}
              autoComplete="current-password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
            <button type="button" className={styles.iconBtn} onClick={() => setShowPwd((v) => !v)} aria-label={showPwd ? 'Masquer le mot de passe' : 'Afficher le mot de passe'}>
              <Icon name="eye" />
            </button>
          </div>
          <button type="submit" className={styles.btnPrimary} disabled={loginState === 'sending'}>
            {loginState === 'sending' ? 'Connexion…' : 'Entrer'}
          </button>
          {loginState === 'error' && <p className={styles.errText}>Mot de passe incorrect.</p>}
        </form>
      </div>
    )
  }

  if (allowed === false) {
    return (
      <div className={styles.screen}>
        <div className={styles.login}>
          <h1>Accès refusé</h1>
          <p>Ce compte ne fait pas partie de l&apos;équipe.</p>
          <button type="button" className={styles.btnSecondary} onClick={() => supabase.auth.signOut()}>
            Se déconnecter
          </button>
        </div>
      </div>
    )
  }

  if (allowed === null) {
    return (
      <div className={styles.screen}>
        <p className={styles.center}>Vérification de l&apos;accès…</p>
      </div>
    )
  }

  // ---------- Dashboard ----------
  setTravelBuffer(settings?.business?.travel_buffer_min ?? 30)
  setReferralGoal(settings?.business?.referral_goal ?? 10)
  setVatRate(settings?.business?.vat_rate ?? null)
  const visibleLeads = hideTests ? leads.filter((l) => l.source !== 'test') : leads
  const visiting = leads.find((l) => l.id === visitingId) || null
  const lowCount = lowStock(products).length
  const openLead = leads.find((l) => l.id === openId) || null
  const newCount = visibleLeads.filter((l) => l.status === 'nouveau').length
  const unreplied = reviews.filter((r) => !r.replied).length
  const newReviews = reviews.filter((r) => isNewReview(r))
  const tasksDue = [...tasks, ...goals].filter((t) => isMine(t, me) && ['late', 'today'].includes(taskGroup(t))).length
  const myEvents = me ? events.filter((e) => e.recipient === me) : []
  const unread = myEvents.filter((e) => !e.read_at)
  const openInbox = () => {
    const ids = unread.map((e) => e.id)
    setInbox(ids)
    readEvents(ids)
  }
  const openQuick = (opts = {}) => setQuick(opts)
  const shared = { leads: visibleLeads, jobs, onOpen: setOpenId, updateLead, logActivity, onReview: (l) => setReviewingId(l.id) }
  const badge = (id) => (id === 'prospects' ? newCount : id === 'avis' ? unreplied : id === 'taches' ? tasksDue : id === 'stock' ? lowCount : 0)
  const current = VIEWS.find((v) => v.id === view)

  return (
    <div className={styles.screen}>
      <div className={styles.app}>
        <aside className={styles.side}>
          <div className={styles.sideBrand}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo/logo-new.png" alt="La Clean Compagny" className={styles.sideLogo} />
            <span className={styles.sideHello}>Espace équipe</span>
          </div>
          <nav className={styles.sideNav} aria-label="Sections">
            {VIEWS.map((v) => (
              <button type="button" key={v.id} className={`${styles.navItem} ${view === v.id ? styles.navOn : ''}`} onClick={() => goTo(v.id)}>
                <Icon name={v.icon} />
                {v.label}
                {badge(v.id) > 0 && <span className={styles.navBadge}>{badge(v.id)}</span>}
              </button>
            ))}
          </nav>
          <div className={styles.sideFoot}>
            <span>
              {loading
                ? 'Synchronisation…'
                : lastSync
                  ? `Données à jour à ${lastSync.toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' })}`
                  : ''}
            </span>
            <button type="button" className={styles.sideLink} onClick={() => supabase.auth.signOut()}>
              <Icon name="lock" size={16} /> Se déconnecter
            </button>
          </div>
        </aside>

        <main className={styles.main}>
          <header className={`${styles.topbar} ${view === 'accueil' ? styles.topbarHome : ''}`}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo/logo-new.png" alt="La Clean Compagny" className={styles.topLogo} />
            <h1 className={styles.pageTitle}>{view === 'accueil' ? 'Aujourd’hui' : current?.label}</h1>
            <div className={styles.topActions}>
              {me && boardReady && <InboxButton count={unread.length} onClick={openInbox} />}
              <button type="button" className={`${styles.iconBtn} ${loading ? styles.spinning : ''}`} onClick={load} aria-label="Actualiser les données">
                <Icon name="refresh" />
              </button>
              <button type="button" className={styles.btnPrimary} onClick={() => openQuick()}>
                <Icon name="plus" /> <span className={styles.hideXs}>Ajouter</span>
              </button>
            </div>
          </header>

          {error && (
            <p className={styles.errBar} role="alert">
              {error}
              <button type="button" onClick={() => setError('')} aria-label="Fermer">
                ×
              </button>
            </p>
          )}

          {!me && boardReady && ['accueil', 'taches'].includes(view) && <WhoPicker me={me} onPick={pickMe} />}
          {view === 'accueil' && unread.length > 0 && (
            <button
              type="button"
              className={`${styles.reviewBanner} ${board.notice}`}
              onClick={() => {
                readEvents(unread.map((e) => e.id))
                goTo('taches')
              }}
            >
              <Icon name="bell" size={20} />
              <span>
                <strong>{unread.length > 1 ? `${unread.length} nouveautés pour vous` : unread[0].title}</strong>
                <span>{unread.length > 1 ? unread.slice(0, 2).map((e) => e.title).join(' · ') : unread[0].body}</span>
              </span>
              <em>Voir →</em>
            </button>
          )}
          {view === 'accueil' && pushNudge && (
            <div className={styles.pushNudge}>
              <Icon name="bell" size={18} />
              <p>Recevez les nouveaux prospects et les tâches qu&apos;on vous ajoute en notification sur ce téléphone, même verrouillé.</p>
              <button type="button" className={styles.btnPrimary} onClick={() => goTo('reglages')}>
                Activer
              </button>
              <button type="button" className={styles.pushNudgeClose} onClick={hidePushNudge} aria-label="Masquer">
                ×
              </button>
            </div>
          )}
          {view === 'accueil' && newReviews.length > 0 && (
            <button type="button" className={styles.reviewBanner} onClick={() => goTo('avis')}>
              <Icon name="star" size={20} />
              <span>
                <strong>
                  {newReviews.length > 1 ? `${newReviews.length} nouveaux avis Google` : `Nouvel avis Google de ${newReviews[0].author}${newReviews[0].rating ? ` (${newReviews[0].rating}★)` : ''}`}
                </strong>
                <span>La réponse est déjà rédigée avec le prénom du client.</span>
              </span>
              <em>Répondre →</em>
            </button>
          )}
          {view === 'accueil' && (
            <Overview
              {...shared}
              cars={cars}
              who={me || memberName}
              me={me}
              docs={docs}
              reviews={reviews}
              stats={stats}
              views={views}
              tasks={tasks}
              subs={subs}
              products={products}
              fc={fc}
              settings={settings}
              goTo={goTo}
              onAdd={openQuick}
              onComplete={setCompleting}
              onToggleTask={toggleTask}
              onStage={setStage}
              onVisit={(l) => setVisitingId(l.id)}
            />
          )}
          {view === 'prospects' && <Pipeline {...shared} />}
          {view === 'planning' && (
            <Planning
              {...shared}
              fc={fc}
              settings={settings}
              saveCoords={saveCoords}
              onAdd={(day, time, lead) => openQuick({ day, time, lead })}
              onComplete={setCompleting}
              onMove={setMoving}
              onGo={(l, min) => setGoing({ lead: l, min })}
              onVisit={(l) => setVisitingId(l.id)}
            />
          )}
          {view === 'taches' && (
            <Tasks tasks={tasks} goals={goals} me={me} ready={boardReady} onAdd={addToBoard} onUpdate={updateOnBoard} onToggle={toggleOnBoard} onDelete={deleteFromBoard} onOpenLead={setOpenId} />
          )}
          {view === 'caisse' && (
            <Cash
              jobs={jobs}
              cars={cars}
              onOpenGarages={() => goTo('partenaires')}
              leads={leads}
              expenses={expenses}
              docs={docs}
              products={products}
              settings={settings}
              onSaveSettings={saveSettings}
              onUpdateJob={updateJob}
              onDeleteExpense={deleteExpense}
              onNewExpense={() => openQuick({ mode: 'depense' })}
              onOpenLead={setOpenId}
            />
          )}
          {view === 'documents' && (
            <Documents
              docs={docs}
              leads={leads}
              basePath={BASE_PATH}
              onCreate={createDoc}
              onUpdate={updateDoc}
              onDelete={deleteDoc}
              onConvert={convertDoc}
              onAvoir={createAvoir}
              onPaid={markPaid}
              settings={settings}
              supabase={supabase}
              flash={flash}
              onOpenLead={(id) => {
                setOpenDocId(null)
                setOpenId(id)
              }}
              openDocId={openDocId}
              setOpenDocId={setOpenDocId}
            />
          )}
          {view === 'fidelite' && (
            <Fidelite
              leads={visibleLeads}
              jobs={jobs}
              subs={subs}
              settings={settings}
              onOpen={setOpenId}
              onAddSub={addSub}
              onUpdateSub={updateSub}
              onDeleteSub={deleteSub}
              onPlanRdv={(lead) => openQuick({ lead })}
              logActivity={logActivity}
            />
          )}
          {view === 'contenu' && <Content leads={leads} jobs={jobs} photos={photos} settings={settings} onSaveSettings={saveSettings} flash={flash} />}
          {view === 'partenaires' && (
            <Partners
              leads={leads}
              docs={docs}
              cars={cars}
              settings={settings}
              onSaveSettings={saveSettings}
              onAddCar={addCar}
              onUpdateCar={updateCar}
              onDeleteCar={deleteCar}
              onMakeDoc={makeGarageDoc}
              onOpenDoc={(id) => {
                setOpenDocId(id)
                goTo('documents')
              }}
              flash={flash}
            />
          )}
          {view === 'stock' && (
            <Stock
              products={products}
              onAdd={addProduct}
              onUpdate={updateProduct}
              onDelete={deleteProduct}
              onTask={(title) => addTask({ title, due_on: toDateInput(new Date().toISOString()) })}
            />
          )}
          {view === 'clients' && <Clients {...shared} />}
          {view === 'avis' && <Reviews {...shared} reviews={reviews} stats={stats} onUpdateReview={updateReview} flash={flash} onSaveStats={saveStats} />}
          {view === 'stats' && <Stats key={statsTab} leads={visibleLeads} jobs={jobs} expenses={expenses} stats={stats} views={views} sync={syncInfo} onSync={syncGoogle} syncing={syncing} initialTab={statsTab} />}
          {view === 'audit' && <Audit settings={settings} onSaveSettings={saveSettings} />}
          {view === 'reglages' && settings && (
            <Settings
              supabase={supabase}
              flash={flash}
              settings={settings}
              onSave={saveSettings}
              onTestAlert={() => rpcFlash('test_alert', 'Test envoyé : regardez le téléphone')}
              onDigestNow={() => rpcFlash('send_digest_now', 'Récap envoyé')}
              onLogout={() => supabase.auth.signOut()}
              exportCsv={exportCsv}
              hideTests={hideTests}
              setHideTests={setHideTests}
              me={me}
              onPickMe={pickMe}
            />
          )}
        </main>
      </div>

      <nav className={styles.bottomNav} aria-label="Sections">
        {VIEWS.filter((v) => MOBILE_LEFT.includes(v.id)).map((v) => (
          <button type="button" key={v.id} className={view === v.id ? styles.bottomOn : ''} onClick={() => goTo(v.id)}>
            <Icon name={v.icon} />
            <span>{v.short || v.label}</span>
            {badge(v.id) > 0 && <em>{badge(v.id)}</em>}
          </button>
        ))}
        <button type="button" className={styles.fab} onClick={() => openQuick()} aria-label="Ajouter un RDV, une tâche ou une dépense">
          <span className={styles.fabIn}>
            <Icon name="plus" size={26} />
          </span>
          <span>Ajouter</span>
        </button>
        {VIEWS.filter((v) => MOBILE_MAIN.includes(v.id) && !MOBILE_LEFT.includes(v.id)).map((v) => (
          <button type="button" key={v.id} className={view === v.id ? styles.bottomOn : ''} onClick={() => goTo(v.id)}>
            <Icon name={v.icon} />
            <span>{v.short || v.label}</span>
            {badge(v.id) > 0 && <em>{badge(v.id)}</em>}
          </button>
        ))}
        <button
          type="button"
          className={!MOBILE_MAIN.includes(view) ? styles.bottomOn : ''}
          onClick={() => setMoreOpen(true)}
          aria-expanded={moreOpen}
        >
          <Icon name="more" />
          <span>Plus</span>
          {unreplied + tasksDue > 0 && <em>{unreplied + tasksDue}</em>}
        </button>
      </nav>

      {moreOpen && (
        <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Plus de sections">
          <button type="button" className={styles.backdrop} onClick={() => setMoreOpen(false)} aria-label="Fermer" />
          <div className={`${styles.sheet} ${styles.sheetSmall}`}>
            <div className={styles.moreGrid}>
              {VIEWS.filter((v) => !MOBILE_MAIN.includes(v.id)).map((v) => (
                <button type="button" key={v.id} className={styles.moreItem} onClick={() => goTo(v.id)}>
                  <Icon name={v.icon} size={22} />
                  <span>{v.label}</span>
                  {badge(v.id) > 0 && <em>{badge(v.id)}</em>}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {inbox && (
        <Inbox
          events={myEvents}
          fresh={inbox}
          onClose={() => setInbox(null)}
          onOpenBoard={() => {
            setInbox(null)
            goTo('taches')
          }}
        />
      )}

      {openLead && (
        <LeadSheet
          key={openLead.id}
          lead={openLead}
          jobs={jobs.filter((j) => j.lead_id === openLead.id)}
          allJobs={jobs}
          docs={docs.filter((d) => d.lead_id === openLead.id)}
          allLeads={leads}
          photos={photos.filter((p) => p.lead_id === openLead.id).slice().reverse()}
          subscription={subs.find((x) => x.lead_id === openLead.id) || null}
          settings={settings}
          onVisit={(l) => {
            setOpenId(null)
            setVisitingId(l.id)
          }}
          onAddSub={addSub}
          onUpdateSub={updateSub}
          onGo={(l) => setGoing({ lead: l })}
          onComplete={setCompleting}
          onPhotos={onPhotos}
          supabase={supabase}
          onClose={() => setOpenId(null)}
          updateLead={updateLead}
          logActivity={logActivity}
          addJob={addJob}
          deleteJob={deleteJob}
          deleteLead={deleteLead}
          onCreateDoc={async (kind, lead) => {
            const doc = await createDoc(kind, lead)
            if (doc) {
              setOpenId(null)
              setOpenDocId(doc.id)
              goTo('documents')
            }
          }}
          onOpenDoc={(id) => {
            setOpenId(null)
            setOpenDocId(id)
            goTo('documents')
          }}
          onPlanRdv={(lead) => {
            setOpenId(null)
            setQuick({ lead })
          }}
        />
      )}

      {quick && (
        <QuickAdd
          leads={leads}
          settings={settings}
          initial={quick}
          onClose={() => setQuick(null)}
          onCreateRdv={createRdv}
          onAddTask={addTask}
          me={me}
          boardReady={boardReady}
          onAddExpense={addExpense}
          onNewProspect={() => {
            setQuick(null)
            setAdding(true)
          }}
          onOpenLead={(id) => {
            setQuick(null)
            setOpenId(id)
          }}
        />
      )}

      {completing && (
        <CompleteRdv
          lead={leads.find((l) => l.id === completing.id) || completing}
          visits={jobs.filter((j) => j.lead_id === completing.id).length}
          settings={settings}
          subscription={subs.find((x) => x.lead_id === completing.id && x.active) || null}
          photos={photos}
          supabase={supabase}
          onPhotos={onPhotos}
          onClose={() => setCompleting(null)}
          onComplete={completeRdv}
          onAskedReview={askedReview}
          onOpenVisit={(l) => {
            setCompleting(null)
            setVisitingId(l.id)
          }}
          onAddSubscription={addSub}
          logActivity={logActivity}
        />
      )}

      {going && (
        <GoRdv
          key={going.lead.id}
          lead={leads.find((l) => l.id === going.lead.id) || going.lead}
          driveMin={going.min || null}
          onClose={() => setGoing(null)}
          onStage={setStage}
          logActivity={logActivity}
        />
      )}

      {visiting && (
        <Visit
          key={visiting.id}
          lead={visiting}
          photos={photos}
          supabase={supabase}
          fc={fc}
          onClose={() => setVisitingId(null)}
          updateLead={updateLead}
          onPhotos={onPhotos}
          onGo={(l) => setGoing({ lead: l })}
          onComplete={(l) => {
            setVisitingId(null)
            setCompleting(l)
          }}
          flash={flash}
          logActivity={logActivity}
        />
      )}

      {reviewingId && leads.find((l) => l.id === reviewingId) && (
        <AskReview
          lead={leads.find((l) => l.id === reviewingId)}
          photos={photos}
          supabase={supabase}
          onPhotos={onPhotos}
          onClose={() => setReviewingId(null)}
          onSent={(ch) => {
            const l = leads.find((x) => x.id === reviewingId)
            askedReview(l)
            logActivity(l.id, ch === 'partage' ? 'whatsapp' : ch, 'Demande d’avis envoyée')
          }}
        />
      )}

      {moving && <MoveRdv lead={moving} leads={leads} onClose={() => setMoving(null)} onMove={moveRdv} />}

      {adding && (
        <AddLead
          onClose={() => setAdding(false)}
          onSave={async (data) => {
            const row = await addLead(data)
            if (row) {
              setAdding(false)
              setOpenId(row.id)
            }
          }}
        />
      )}

      {toast && <div className={styles.toast}>{toast}</div>}
    </div>
  )
}
