// Organisation des contenus en grappes (« clusters »).
//
// Un thème = une page pilier (celle qui vend) + des contenus qui répondent
// chacun à une seule question et renvoient vers le pilier. Les liens vont dans
// les deux sens : pilier → articles (pages prestations, /tarifs, /conseils) et
// article → pilier + voisins de grappe (bloc « Dans le même dossier »).
//
// `about` : notions de lib/data/entities.js, reprises dans les données structurées.
//
// Un article non encore publié (date future dans lib/data/articles.js) peut
// déjà figurer ici : il n'apparaît nulle part avant son jour de sortie.
//
// CARTE DES SUJETS, ce qui reste à couvrir quand le calendrier actuel sera
// passé (choisir d'abord ce que la Search Console montre entre la 8e et la 30e place) :
// - intérieur : ciel de toit taché, sable et terre, ceintures
// - carrosserie : résine des arbres, traces de goudron, jantes, pare-brise gras
// - moments clés : voiture de société, mariage, voiture restée longtemps à l'arrêt
// - maison : chaises et fauteuils, tapis, poussette
// - études de cas : une voiture, son état de départ, le temps passé, le résultat
export const CLUSTERS = [
  {
    id: 'interieur-odeurs',
    about: ['Nettoyage', 'Ozone'],
    title: 'Intérieur, taches et odeurs',
    intro:
      "Ce qui part avec de l'eau tiède et de la patience, ce qui demande une machine, et dans quel ordre s'y prendre.",
    pillar: { href: '/prestations/nettoyage-interieur-voiture', label: 'Nettoyage intérieur voiture à Angers' },
    articles: [
      'enlever-tache-siege-tissu-voiture',
      'enlever-aureole-siege-voiture',
      'nettoyer-siege-auto-enfant',
      'enlever-mauvaise-odeur-voiture',
      'enlever-odeur-cigarette-voiture',
      'enlever-odeur-humidite-voiture',
      'nettoyer-vomi-voiture',
      'enlever-poils-chien-voiture',
      'entretenir-interieur-cuir-bons-gestes',
    ],
    comparatifs: ['coup-de-propre-ou-sortie-de-concession'],
  },
  {
    id: 'carrosserie-protection',
    about: ['Detailing automobile', 'Polissage'],
    title: 'Carrosserie, brillance et protection',
    intro: "Rayures, voile terne, phares jaunis : reconnaître le problème avant de payer la mauvaise prestation.",
    pillar: { href: '/prestations/detailing-automobile', label: 'Detailing automobile à Angers' },
    articles: [
      'polissage-ou-lustrage-quelle-difference',
      'micro-rayures-carrosserie-voiture',
      'traitement-ceramique-vs-cire',
      'preparer-voiture-hiver',
      'enlever-sel-deneigement-voiture',
      'enlever-pollen-voiture',
      'enlever-fiente-oiseau-voiture',
    ],
    comparatifs: ['renover-phares-kit-professionnel-ou-remplacement'],
  },
  {
    id: 'prix-moments-cles',
    about: ['Nettoyage', 'Detailing automobile'],
    title: 'Prix, vente et restitution',
    intro: 'Combien prévoir, quand le faire, et quand ça vaut vraiment le coup.',
    pillar: { href: '/tarifs', label: "Tarifs d'un nettoyage de voiture à Angers" },
    articles: [
      'preparer-voiture-revente',
      'nettoyage-voiture-restitution-loa-lld',
      'frequence-nettoyage-voiture',
      'nettoyer-utilitaire-professionnel',
    ],
    comparatifs: ['ou-faire-nettoyer-sa-voiture-angers', 'domicile-ou-station-de-lavage'],
  },
  {
    id: 'textiles-maison',
    about: ['Canapé', 'Matelas', 'Tapis'],
    title: 'Canapé, matelas et tapis',
    intro: 'Les mêmes machines que pour les sièges de voiture, appliquées aux textiles de la maison.',
    pillar: { href: '/prestations/nettoyage-canape-matelas', label: 'Nettoyage textile à domicile à Angers' },
    articles: ['nettoyer-canape-tissu', 'tache-urine-matelas', 'matelas-jauni-transpiration'],
    comparatifs: ['shampouineuse-ou-professionnel-canape'],
  },
]

export function getClusterOfArticle(slug) {
  return CLUSTERS.find((c) => c.articles.includes(slug)) || null
}

export function getClusterOfComparatif(slug) {
  return CLUSTERS.find((c) => c.comparatifs.includes(slug)) || null
}
