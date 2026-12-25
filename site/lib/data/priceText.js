import {
  PRICING_MATRIX,
  LUSTRAGE_MINUTE_HIGHLIGHT,
  OPTICS_PRICING,
  MOTO_PRICING,
  ADDITIONAL_CARE,
  EXTERIOR_PROMO_PRICES,
  PASS_6_MOIS,
  PASS_3_MOIS,
  formatEuro,
} from './pricing'
import { COMPLEMENTARY_SERVICES, OZONE_TREATMENT } from './services'

// Prix de départ (citadine) à citer dans les textes : articles, comparatifs,
// page /tarifs. Calculés depuis la grille : quand Enzo change un prix dans
// lib/data/pricing.js, tous les textes suivent.
const care = (id) => ADDITIONAL_CARE.find((c) => c.id === id)?.price
const extra = (id) => COMPLEMENTARY_SERVICES.find((s) => s.id === id)?.basePrice

export const PRICE = {
  coup: PRICING_MATRIX['coup-de-propre'].citadine,
  sortie: PRICING_MATRIX['sortie-concession'].citadine,
  lavage: PRICING_MATRIX['lavage-exterieur'].citadine,
  lavagePromo: EXTERIOR_PROMO_PRICES.citadine,
  approfondi: PRICING_MATRIX['lavage-exterieur-approfondi'].citadine,
  decontamination: PRICING_MATRIX['decontamination-complete'].citadine,
  minute: LUSTRAGE_MINUTE_HIGHLIGHT.fromPrice,
  express: PRICING_MATRIX['lustrage-express'].citadine,
  finition: PRICING_MATRIX['lustrage-finition'].citadine,
  correction: PRICING_MATRIX['correction-avancee'].citadine,
  phares: OPTICS_PRICING.fromPrice,
  pharesMax: Math.max(...OPTICS_PRICING.levels.map((l) => l.price)),
  ozone: OZONE_TREATMENT.basePrice,
  cuir: extra('traitement-cuir'),
  textileCible: care('textile-cible'),
  textileComplet: care('textile-complet'),
  coffre: care('coffre'),
  moto: MOTO_PRICING.fromPrice,
  pass2: PASS_6_MOIS.prices.citadine,
  pass4: PASS_3_MOIS.prices.citadine,
}

export const eur = formatEuro
