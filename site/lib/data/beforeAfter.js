// Paires avant/après (accueil, galerie, pages communes, articles). Chaque véhicule a
// été identifié à partir des photos elles-mêmes (marque visible sur le volant,
// la plage arrière, le tapis ou le seuil de porte) pour donner un alt et un nom de
// fichier réellement descriptifs, au lieu d'un simple numéro. `alt` est la
// description de base ; BeforeAfterSlider et StaticBeforeAfterGallery y
// ajoutent eux-mêmes le suffixe « — avant »/« — après ».
//
// `city` : commune où la voiture a été nettoyée (slug de lib/data/cities.js), quand
// on la connaît : c'est ce qui permet à chaque page commune de montrer une voiture
// réellement nettoyée sur place. Pour les petites communes, on reste volontairement
// vague (« près d'Angers »), par discrétion pour les clients. Les fichiers de
// public/ s'exportent toujours sans leurs métadonnées.
const PAIRS = [
  { n: 1, file: 'coffre-citadine-angers', alt: 'Coffre de citadine nettoyé en profondeur à Angers', caption: 'Coffre de citadine' },
  { n: 2, file: 'interieur-peugeot-308-angers', alt: 'Habitacle de Peugeot 308 nettoyé à Angers', caption: 'Peugeot 308, habitacle' },
  { n: 3, file: 'banquette-mercedes-angers', alt: 'Banquette cuir de Mercedes nettoyée à Beaucouzé', caption: 'Mercedes, banquette, à Beaucouzé', city: 'beaucouze' },
  { n: 4, file: 'banquette-hyundai-angers', alt: "Banquette arrière de Hyundai nettoyée près d'Angers", caption: 'Hyundai, banquette arrière' },
  { n: 5, file: 'interieur-hyundai-tucson-angers', alt: "Habitacle de Hyundai Tucson nettoyé près d'Angers", caption: 'Hyundai Tucson, habitacle' },
  { n: 6, file: 'interieur-citroen-angers', alt: 'Habitacle de Citroën nettoyé à Trélazé', caption: 'Citroën, côté passager, à Trélazé', city: 'trelaze' },
  { n: 7, file: 'interieur-citroen-c4-picasso-angers', alt: 'Habitacle de Citroën C4 Picasso nettoyé à Trélazé', caption: 'Citroën C4 Picasso, à Trélazé', city: 'trelaze' },
  { n: 8, file: 'tapis-peugeot-angers', alt: "Tapis de sol de Peugeot nettoyé en profondeur près d'Angers", caption: 'Peugeot, tapis et moquette' },
  { n: 9, file: 'interieur-renault-angers', alt: "Banquette arrière de Renault nettoyée près d'Angers", caption: 'Renault, banquette arrière' },
  { n: 10, file: 'interieur-renault-koleos-angers', alt: "Habitacle cuir de Renault Koleos nettoyé près d'Angers", caption: 'Renault Koleos, cuir' },
  { n: 11, file: 'plancher-voiture-angers', alt: "Plancher de voiture nettoyé en profondeur près d'Angers", caption: 'Plancher et rails de siège' },
  { n: 12, file: 'interieur-toyota-chr-angers', alt: "Habitacle de Toyota C-HR nettoyé près d'Angers", caption: 'Toyota C-HR, habitacle' },
  { n: 13, file: 'interieur-alfa-romeo-angers', alt: 'Habitacle cuir d’Alfa Romeo nettoyé à Angers', caption: 'Alfa Romeo, cuir, à Angers', city: 'angers' },
  // Ajoutées le 25/12/2026 (photos d'origine jamais publiées jusque-là).
  { n: 14, file: 'interieur-volkswagen-golf-4-angers', alt: "Poste de conduite de Volkswagen Golf 4 nettoyé près d'Angers", caption: 'Volkswagen Golf 4, poste de conduite' },
  { n: 15, file: 'banquette-volkswagen-golf-4-angers', alt: "Banquette et moquette de Volkswagen Golf 4 nettoyées près d'Angers", caption: 'Volkswagen Golf 4, banquette et moquette' },
  { n: 16, file: 'banquette-peugeot-5008-angers', alt: "Sièges arrière de Peugeot 5008 nettoyés près d'Angers", caption: 'Peugeot 5008, voiture familiale' },
  { n: 17, file: 'coffre-alfa-romeo-stelvio-angers', alt: 'Coffre d’Alfa Romeo Stelvio nettoyé à Angers', caption: 'Alfa Romeo Stelvio, coffre, à Angers', city: 'angers' },
  { n: 18, file: 'interieur-kia-sportage-saint-barthelemy-danjou', alt: "Habitacle de Kia Sportage nettoyé à Saint-Barthélemy-d'Anjou", caption: "Kia Sportage, à Saint-Barthélemy-d'Anjou", city: 'saint-barthelemy-danjou' },
  { n: 19, file: 'interieur-mercedes-cla-angers', alt: "Habitacle de Mercedes CLA nettoyé près d'Angers", caption: 'Mercedes CLA, habitacle' },
  { n: 20, file: 'interieur-citroen-ds3-beaucouze', alt: 'Habitacle de Citroën DS3 nettoyé à Beaucouzé', caption: 'Citroën DS3, à Beaucouzé', city: 'beaucouze' },
  { n: 21, file: 'interieur-mini-john-cooper-works-beaucouze', alt: 'Habitacle de Mini John Cooper Works nettoyé à Beaucouzé', caption: 'Mini John Cooper Works, à Beaucouzé', city: 'beaucouze' },
]

export const BEFORE_AFTER_PAIRS = PAIRS.map((p) => ({
  id: p.n,
  before: `/images/avant-apres/nettoyage-${p.file}-avant.jpg`,
  after: `/images/avant-apres/nettoyage-${p.file}-apres.jpg`,
  alt: p.alt,
  caption: p.caption,
  city: p.city,
}))

export function getPair(id) {
  return BEFORE_AFTER_PAIRS.find((p) => p.id === id)
}

// Paires pour une page commune : d'abord les voitures nettoyées sur place, puis
// d'autres réalisations, décalées selon `offset` pour varier d'une page à l'autre.
export function getPairsForCity(slug, count, offset = 0) {
  const local = BEFORE_AFTER_PAIRS.filter((p) => p.city === slug)
  const others = BEFORE_AFTER_PAIRS.filter((p) => p.city !== slug)
  const fill = Array.from({ length: Math.max(0, count - local.length) }, (_, i) => others[(offset + i) % others.length])
  return [...local.slice(0, count), ...fill]
}

// Page Pro : parmi les 5 photos d'origine, seules 2 montrent vraiment une
// cabine d'engin de chantier (pelleteuse) — les 3 autres sont des utilitaires
// (Renault, Peugeot, Volkswagen), identifiés eux aussi directement sur les
// photos. D'où l'intitulé de la section, volontairement plus large que « engins
// de chantier » (cf. app/pro/page.js).
const BTP_SOURCE = [
  { n: 1, slug: 'cabine-pelleteuse', alt: 'Cabine de pelleteuse nettoyée à Angers' },
  { n: 2, slug: 'utilitaire-renault', alt: 'Utilitaire Renault nettoyé à Angers' },
  { n: 3, slug: 'utilitaire-peugeot', alt: 'Utilitaire Peugeot nettoyé à Angers' },
  { n: 4, slug: 'cabine-engin-chantier', alt: "Cabine d'engin de chantier nettoyée à Angers" },
  { n: 5, slug: 'utilitaire-volkswagen', alt: 'Utilitaire Volkswagen nettoyé à Angers' },
]

export const BTP_PAIRS = BTP_SOURCE.map((p) => ({
  id: p.n,
  before: `/images/btp/nettoyage-${p.slug}-angers-avant.jpg`,
  after: `/images/btp/nettoyage-${p.slug}-angers-apres.jpg`,
  alt: p.alt,
  caption: p.alt.replace(' à Angers', ''),
}))
