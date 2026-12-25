// Entités publiques reliées à La Clean Compagny dans les données structurées
// (lib/schema.js) : communes desservies et notions du métier. Chaque lien
// pointe vers la fiche Wikidata / Wikipédia de l'entité, pour que Google et les
// IA comprennent sans ambiguïté de quel Avrillé ou de quel « polissage » on
// parle. Identifiants relevés sur Wikidata le 25/12/2026.

const wikidata = (id) => `https://www.wikidata.org/wiki/${id}`
const wikipedia = (title) => `https://fr.wikipedia.org/wiki/${encodeURIComponent(title.replace(/ /g, '_'))}`

// Clé = slug de lib/data/cities.js.
export const CITY_ENTITIES = {
  angers: { id: 'Q38380', title: 'Angers' },
  trelaze: { id: 'Q1382861', title: 'Trélazé' },
  avrille: { id: 'Q791403', title: 'Avrillé (Maine-et-Loire)' },
  'les-ponts-de-ce': { id: 'Q752975', title: 'Les Ponts-de-Cé' },
  bouchemaine: { id: 'Q1103755', title: 'Bouchemaine' },
  'saint-barthelemy-danjou': { id: 'Q1384064', title: "Saint-Barthélemy-d'Anjou" },
  'verrieres-en-anjou': { id: 'Q21979913', title: 'Verrières-en-Anjou' },
  beaucouze: { id: 'Q813366', title: 'Beaucouzé' },
  'murs-erigne': { id: 'Q1384899', title: 'Mûrs-Erigné' },
  'montreuil-juigne': { id: 'Q186288', title: 'Montreuil-Juigné' },
  ecouflant: { id: 'Q609005', title: 'Écouflant' },
  'sainte-gemmes-sur-loire': { id: 'Q1385394', title: 'Sainte-Gemmes-sur-Loire' },
}

const DEPARTMENT = {
  '@type': 'AdministrativeArea',
  name: 'Maine-et-Loire',
  sameAs: [wikidata('Q12584'), wikipedia('Maine-et-Loire')],
}

// Nœud schema.org d'une commune, avec ses liens d'entité.
export function cityNode(city) {
  const entity = CITY_ENTITIES[city.slug]
  return {
    '@type': 'City',
    name: city.name,
    ...(entity ? { sameAs: [wikidata(entity.id), wikipedia(entity.title)] } : {}),
    containedInPlace: DEPARTMENT,
  }
}

// Notions du métier (`knowsAbout` de l'entreprise et d'Enzo, `about` des articles).
const CONCEPTS = [
  { name: 'Detailing automobile', id: 'Q1047163' },
  { name: 'Nettoyage', id: 'Q12773274' },
  { name: 'Polissage', id: 'Q1054722' },
  { name: 'Ozone', id: 'Q36933' },
  { name: 'Canapé', id: 'Q131514' },
  { name: 'Matelas', id: 'Q171495' },
  { name: 'Tapis', id: 'Q163446' },
]

// Sans argument : toutes les notions. Avec une liste de noms : celles-là seulement.
export function knowsAbout(names) {
  return CONCEPTS.filter((c) => !names || names.includes(c.name)).map((c) => ({
    '@type': 'Thing',
    name: c.name,
    sameAs: wikidata(c.id),
  }))
}
