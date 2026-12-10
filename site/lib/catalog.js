// Catalogue des prestations (prix = tarifs du site), partagé entre l'espace
// équipe et la réservation en ligne. Aucune donnée privée ici : ce fichier
// part dans le code public du site.

import {
  FORMULAS_PRICING,
  EXTERIOR_PRICING,
  EXTERIOR_PROMO,
  EXTERIOR_PROMO_PRICES,
  CORRECTION_PRICING,
  LUSTRAGE_MINUTE_HIGHLIGHT,
  MOTO_PRICING,
  OPTICS_PRICING,
} from '@/lib/data/pricing'
import { COMPLEMENTARY_SERVICES } from '@/lib/data/services'

export const WORK_START = 8
export const WORK_END = 19

// Gabarits (id = valeur de leads.vehicle_size).
export const QUICK_SIZES = [
  { id: 'citadine', label: 'Citadine' },
  { id: 'compacte-berline', label: 'Berline' },
  { id: 'suv-break', label: 'SUV / break' },
  { id: 'grand-suv', label: 'Grand SUV' },
  { id: 'utilitaire', label: 'Utilitaire' },
  { id: 'moto', label: 'Moto' },
]

const priceKey = (size) => (size === 'utilitaire' ? 'grand-suv' : size)

// Avantage Sortie de Concession : le lavage extérieur à −50 %, en option, et
// uniquement avec cette formule (cf. EXTERIOR_PROMO dans lib/data/pricing.js).
// Quand le client prend les deux, la prestation enregistrée porte ce libellé.
const PROMO_FORMULA = FORMULAS_PRICING.find((f) => f.id === EXTERIOR_PROMO.formulaId)
const PROMO_EXTERIOR = EXTERIOR_PRICING.find((f) => f.id === EXTERIOR_PROMO.serviceId)
const PROMO_SUFFIX = ` (−${EXTERIOR_PROMO.percent} %)`
export const EXTERIOR_ADDON_LABEL = `Nettoyage intérieur – ${PROMO_FORMULA.name} + ${PROMO_EXTERIOR.name}${PROMO_SUFFIX}`

// Données de l'encart « Votre avantage » de la réservation en ligne.
export const EXTERIOR_ADDON = {
  id: PROMO_EXTERIOR.id,
  formulaId: PROMO_FORMULA.id,
  formulaName: PROMO_FORMULA.name,
  name: PROMO_EXTERIOR.name,
  percent: EXTERIOR_PROMO.percent,
  includesText: PROMO_EXTERIOR.includes.join(' · '),
  fullPrices: PROMO_EXTERIOR.prices,
  prices: EXTERIOR_PROMO_PRICES,
  // Premiers prix, affichés tant que le gabarit n'est pas choisi.
  fromFull: Math.min(...Object.values(PROMO_EXTERIOR.prices)),
  fromPrice: Math.min(...Object.values(EXTERIOR_PROMO_PRICES)),
}

// Prestations qui en obligent une autre (ex. le lustrage impose le lavage
// extérieur) : la règle vit dans lib/data/services.js (champ `requires`), la
// même que celle du configurateur de devis. Clé = id de la grille tarifaire.
const REQUIRES = Object.fromEntries(
  COMPLEMENTARY_SERVICES.filter((s) => s.requires).map((s) => [s.pricingRef || s.id, { ids: s.requires, note: s.requiresNote }])
)

// minutes = durée habituelle sur place ; online = réservable en ligne.
// Pour la réservation en ligne, où le client peut choisir plusieurs prestations :
// - exclusive : une seule prestation par famille (les niveaux d'une même
//   prestation se remplacent : 2 formules habitacle, 3 lavages, 3 lustrages) ;
// - covers : prestations déjà contenues dans celle-ci (un lavage approfondi
//   contient le lavage extérieur) ;
// - requires / requiresNote : prestations obligatoires avec celle-ci ;
// - solo : ne se combine avec rien (la moto est un autre véhicule).
export const CATALOG = [
  ...FORMULAS_PRICING.map((f) => ({
    id: f.id,
    label: `Nettoyage intérieur – ${f.name}`,
    short: f.name,
    prices: f.prices,
    minutes: f.id === 'sortie-concession' ? 240 : 150,
    online: true,
    exclusive: 'formule',
  })),
  // Sortie de Concession + lavage extérieur à −50 % : pas une carte à part sur
  // la réservation en ligne (le client coche les deux), mais une prestation à
  // part entière pour l'espace équipe (prix, planning, checklist).
  {
    id: 'sortie-concession-exterieur',
    label: EXTERIOR_ADDON_LABEL,
    short: 'Sortie de Concession + ext. −50 %',
    prices: Object.fromEntries(
      Object.entries(PROMO_FORMULA.prices).map(([tier, price]) => [tier, price + EXTERIOR_PROMO_PRICES[tier]])
    ),
    minutes: 240,
    online: false,
  },
  ...EXTERIOR_PRICING.map((f) => ({
    id: f.id,
    label: f.name,
    short: { 'lavage-exterieur': 'Lavage ext.', 'lavage-exterieur-approfondi': 'Ext. approfondi', 'decontamination-complete': 'Décontamination' }[f.id] || f.name,
    prices: f.prices,
    minutes: f.id === 'lavage-exterieur' ? 60 : 120,
    online: true,
    exclusive: 'exterieur',
    covers: f.id === 'lavage-exterieur' ? undefined : ['lavage-exterieur'],
  })),
  { id: 'lustrage-minute', label: 'Lustrage minute', short: 'Lustrage minute', from: LUSTRAGE_MINUTE_HIGHLIGHT.fromPrice, minutes: 60, online: true },
  ...CORRECTION_PRICING.map((f) => ({
    id: f.id,
    label: f.name,
    short: f.name,
    prices: f.prices,
    minutes: f.id === 'lustrage-express' ? 180 : f.id === 'lustrage-finition' ? 300 : 420,
    online: true,
    exclusive: 'lustrage',
    requires: REQUIRES[f.id]?.ids,
    requiresNote: REQUIRES[f.id]?.note,
  })),
  { id: 'renovation-optiques', label: 'Rénovation des phares', short: 'Phares', from: OPTICS_PRICING.fromPrice, minutes: 60, online: true },
  { id: 'moto', label: 'Nettoyage moto', short: 'Moto', from: MOTO_PRICING.fromPrice, minutes: 90, online: true, solo: true },
  { id: 'canape', label: 'Canapé, matelas, tapis', short: 'Canapé / tissus', minutes: 150, online: false },
  { id: 'pro', label: 'Flotte / professionnel', short: 'Pro / flotte', minutes: 240, online: false },
]

// ---------------------------------------------------------------------------
// Réservation en ligne : plusieurs prestations dans le même rendez-vous.
// `ids` = liste des id de CATALOG choisis par le client.
// ---------------------------------------------------------------------------
const catalogById = (id) => CATALOG.find((c) => c.id === id)
const catalogOrder = (ids) => CATALOG.filter((c) => ids.includes(c.id)).map((c) => c.id)

// Une prestation obligatoire est satisfaite si elle est choisie, ou si une
// prestation choisie la contient déjà (ex. lavage approfondi → lavage extérieur).
const isCovered = (ids, requiredId) => ids.some((id) => id === requiredId || catalogById(id)?.covers?.includes(requiredId))

// Ajoute les prestations rendues obligatoires par la sélection.
function withRequired(ids) {
  const next = [...ids]
  ids.forEach((id) => {
    ;(catalogById(id)?.requires || []).forEach((requiredId) => {
      if (!isCovered(next, requiredId)) next.push(requiredId)
    })
  })
  return catalogOrder(next)
}

// Noms des prestations choisies qui rendent `id` obligatoire (vide si aucune).
export function requiredBy(ids, id) {
  return ids
    .map(catalogById)
    .filter((c) => c?.requires?.includes(id))
    .map((c) => c.short)
}

// Clic sur une prestation : l'ajoute ou la retire, remplace la prestation de la
// même famille (exclusive), et remet les prestations obligatoires. Une
// prestation obligatoire ne peut donc pas être retirée tant que celle qui
// l'impose est choisie.
export function toggleService(ids, id) {
  const item = catalogById(id)
  if (!item) return ids
  if (ids.includes(id)) return withRequired(ids.filter((x) => x !== id))
  const kept = item.solo
    ? []
    : ids.filter((x) => {
        const other = catalogById(x)
        return other && !other.solo && !(item.exclusive && other.exclusive === item.exclusive)
      })
  return withRequired([...kept, id])
}

// État de la sélection côté réservation : `ids` (prestations retenues) et
// `auto` (celles ajoutées d'office parce qu'une autre les impose). Une
// prestation ajoutée d'office repart toute seule quand plus rien ne l'impose :
// le client ne paie jamais une prestation qu'il n'a pas choisie.
export function toggleSelection(state, id) {
  // Prestation obligatoire : le clic ne la retire pas.
  if (state.ids.includes(id) && requiredBy(state.ids, id).length > 0) return state
  const picked = toggleService(state.ids, id)
  const added = picked.filter((x) => x !== id && !state.ids.includes(x))
  const auto = [...state.auto.filter((x) => x !== id && picked.includes(x)), ...added]
  const ids = picked.filter((x) => !auto.includes(x) || requiredBy(picked, x).length > 0)
  return { ids, auto: auto.filter((x) => ids.includes(x)) }
}

// Premier prix d'une prestation : celui du gabarit choisi, sinon le plus bas.
export function startingPrice(item, size) {
  if (!item.prices) return item.from ?? null
  return item.prices[priceKey(size)] ?? Math.min(...Object.values(item.prices))
}

// La remise s'applique au lavage extérieur pris avec la Sortie de Concession.
const hasPromo = (ids, id) => id === EXTERIOR_PROMO.serviceId && ids.includes(EXTERIOR_PROMO.formulaId) && ids.includes(id)

// Détail de la sélection pour un gabarit : une ligne par prestation, avec son
// prix (null tant que le gabarit manque) et, si remisée, son prix plein.
export function selectionLines(ids, size) {
  return catalogOrder(ids).map((id) => {
    const item = catalogById(id)
    const full = item.prices ? item.prices[priceKey(size)] ?? null : item.from ?? null
    const discount = hasPromo(ids, id) ? EXTERIOR_PROMO.percent : 0
    return {
      id,
      short: item.short,
      fullPrice: full,
      price: full === null ? null : (full * (100 - discount)) / 100,
      discount,
    }
  })
}

// Total de la sélection (null tant qu'un prix dépend du gabarit non choisi).
export function selectionTotal(lines) {
  if (!lines.length || lines.some((l) => l.price === null)) return null
  return lines.reduce((sum, l) => sum + l.price, 0)
}

// Durée du rendez-vous : somme des durées. Le lavage extérieur pris avec la
// Sortie de Concession n'ajoute pas de temps (les 4 h de la formule le
// comptaient déjà quand il était inclus).
export function selectionMinutes(ids) {
  return catalogOrder(ids).reduce((sum, id) => sum + (hasPromo(ids, id) ? 0 : catalogById(id).minutes), 0)
}

// Libellé enregistré pour le rendez-vous (120 caractères max en base) : les
// noms complets tant que ça tient, sinon les noms courts.
export function selectionLabel(ids) {
  const ordered = catalogOrder(ids)
  const join = (key) => ordered.map((id) => `${catalogById(id)[key]}${hasPromo(ids, id) ? PROMO_SUFFIX : ''}`).join(' + ')
  const full = join('label')
  return full.length <= 120 ? full : join('short')
}

export function catalogItem(service) {
  if (!service) return null
  const s = service.toLowerCase()
  return CATALOG.find((c) => c.label.toLowerCase() === s) || CATALOG.find((c) => s.includes(c.short.toLowerCase())) || null
}

// Prix du site pour une prestation et un gabarit (null si sur devis).
export function priceFor(service, size) {
  const item = catalogItem(service)
  if (!item) return null
  if (item.prices && size && item.prices[priceKey(size)]) return item.prices[priceKey(size)]
  return item.from || null
}

export function defaultMinutes(service) {
  const item = catalogItem(service)
  if (item) return item.minutes
  const s = (service || '').toLowerCase()
  if (/compl|concession|lustrage|polissage|céramique|ceramique/.test(s)) return 240
  if (/ext/.test(s)) return 90
  return 150
}

// Famille de prestation : sert aux checklists, aux relances, à la météo et au stock.
function singleFamily(s) {
  if (/canap|matelas|tapis|tissu/.test(s)) return 'canape'
  if (/phare|optique/.test(s)) return 'phares'
  if (/moto/.test(s)) return 'moto'
  if (/c[ée]ramique/.test(s)) return 'ceramique'
  if (/lustrage|polissage|correction/.test(s)) return 'lustrage'
  if (/int[ée]rieur \+ ext|complet/.test(s)) return 'complet'
  if (/int[ée]rieur|propre|concession|ozone/.test(s)) return 'interieur'
  if (/ext|lavage|d[ée]contamination/.test(s)) return 'exterieur'
  return 'autre'
}

// Plusieurs prestations dans le même rendez-vous (« A + B », réservation en
// ligne) : intérieur + n'importe quel travail dehors = « complet » ; sinon la
// famille la plus exigeante l'emporte (un lustrage contient son lavage).
const FAMILY_PRIORITY = ['complet', 'ceramique', 'lustrage', 'exterieur', 'phares', 'moto', 'canape', 'interieur']
export function serviceFamily(service) {
  const s = (service || '').toLowerCase()
  const whole = singleFamily(s)
  const parts = s.split(' + ')
  if (parts.length < 2 || whole === 'complet') return whole
  const families = [...new Set(parts.map(singleFamily))]
  const outdoor = families.some((f) => ['exterieur', 'lustrage', 'ceramique', 'phares'].includes(f))
  if (families.includes('interieur') && outdoor) return 'complet'
  return FAMILY_PRIORITY.find((f) => families.includes(f)) || whole
}

// Les prestations qui se font dehors et craignent la pluie.
export function isOutdoor(service) {
  return ['exterieur', 'lustrage', 'ceramique', 'moto', 'complet', 'phares'].includes(serviceFamily(service))
}

// Délai conseillé avant de reproposer la même prestation (jours).
export const RECALL_DAYS = {
  interieur: 90,
  exterieur: 30,
  complet: 60,
  lustrage: 180,
  ceramique: 365,
  phares: 365,
  canape: 180,
  moto: 60,
  autre: 120,
}

export function recallDays(service) {
  return RECALL_DAYS[serviceFamily(service)] || 120
}

export const CHECKLISTS = {
  interieur: [
    'Photos avant',
    'Aspiration complète (sièges, tapis, coffre)',
    'Plastiques et tableau de bord',
    'Sièges / textiles ou cuir',
    'Ciel de toit et montants',
    'Bas de portes et joints',
    'Vitres intérieures',
    'Désodorisation',
    'Photos après',
    'Tour du véhicule avec le client',
  ],
  exterieur: [
    'Photos avant',
    'Prélavage / mousse active',
    'Jantes et passages de roue',
    'Lavage manuel 2 seaux',
    'Rinçage et séchage microfibre',
    'Vitres extérieures',
    'Pneus (dressing)',
    'Photos après',
    'Tour du véhicule avec le client',
  ],
  complet: [
    'Photos avant',
    'Extérieur : prélavage, jantes, lavage, séchage',
    'Intérieur : aspiration complète',
    'Plastiques, tableau de bord, bas de portes',
    'Sièges / textiles ou cuir',
    'Vitres intérieur + extérieur',
    'Désodorisation et pneus',
    'Photos après',
    'Tour du véhicule avec le client',
  ],
  lustrage: [
    'Photos avant (en lumière)',
    'Lavage + décontamination',
    'Masquage plastiques et joints',
    'Test de passe sur un élément',
    'Polissage',
    'Contrôle à la lampe',
    'Protection (cire / sealant)',
    'Photos après',
    'Tour du véhicule avec le client',
  ],
  ceramique: [
    'Photos avant',
    'Lavage + décontamination',
    'Polissage de préparation',
    'Dégraissage (IPA)',
    'Application du traitement',
    'Temps de séchage respecté',
    'Photos après',
    'Consignes d’entretien données au client',
  ],
  phares: ['Photos avant', 'Masquage', 'Ponçage', 'Polissage', 'Protection UV', 'Photos après'],
  canape: ['Photos avant', 'Aspiration', 'Prétraitement des taches', 'Injection-extraction', 'Photos après', 'Consignes de séchage données'],
  moto: ['Photos avant', 'Protection des parties sensibles', 'Prélavage', 'Lavage', 'Séchage soufflé', 'Chaîne / plastiques', 'Photos après'],
  autre: ['Photos avant', 'Prestation réalisée', 'Photos après', 'Tour avec le client'],
}

export function checklistFor(service) {
  return CHECKLISTS[serviceFamily(service)] || CHECKLISTS.autre
}

// Famille → catégorie de produits consommés (table products.applies_to).
export function stockCategory(service) {
  const f = serviceFamily(service)
  if (f === 'interieur' || f === 'canape') return 'interieur'
  if (f === 'lustrage' || f === 'ceramique' || f === 'phares') return 'lustrage'
  if (f === 'complet') return 'complet'
  return 'exterieur'
}
