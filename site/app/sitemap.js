import { SITE } from '@/lib/constants'
import { STANDALONE_CITIES, GROUPED_COMMUNES_PATH } from '@/lib/data/cities'
import { getPublishedArticles, contentImage } from '@/lib/data/articles'
import { COMPARATIFS } from '@/lib/data/comparatifs'
import { SERVICE_PAGES, SERVICE_PAGES_UPDATED } from '@/lib/data/servicePages'
import { BEFORE_AFTER_PAIRS, getPairsForCity } from '@/lib/data/beforeAfter'
import { publishTime } from '@/lib/published'

// Un article programmé entre dans le sitemap le jour de sa sortie.
export const revalidate = 3600

// Date de dernière modification RÉELLE de chaque page. Google ignore un lastmod
// qui change à chaque déploiement : ne mettre à jour une date que si le contenu
// a vraiment changé. `DEFAULT` = dernière refonte générale.
const DEFAULT = '2026-12-01'
const DEC_25 = '2026-12-25'
const JAN_2 = '2027-01-02'

const STATIC_ROUTES = [
  { path: '/', updated: JAN_2, images: ['/images/hero/ferrari-lavage-mousse-hero.jpg'] },
  { path: '/tarifs', updated: JAN_2 },
  { path: '/prestations', updated: JAN_2 },
  { path: '/comparatifs', updated: DEC_25 },
  { path: '/pro', updated: JAN_2 },
  { path: '/reserver', updated: JAN_2 },
  { path: '/galerie', updated: DEC_25, images: BEFORE_AFTER_PAIRS.flatMap((p) => [p.before, p.after]) },
  { path: '/evenements', updated: JAN_2 },
  { path: '/notre-histoire', images: ['/images/equipe/enzo-soldet-gerant-la-clean-compagny.jpg'] },
  { path: '/zone-intervention', updated: JAN_2 },
  { path: GROUPED_COMMUNES_PATH },
  { path: '/faq', updated: JAN_2 },
  { path: '/avis', updated: JAN_2 },
  { path: '/bons-cadeaux' },
  { path: '/contact' },
  { path: '/mentions-legales' },
  { path: '/politique-de-confidentialite', updated: JAN_2 },
  { path: '/cgv' },
]

const url = (path) => new URL(path, SITE.url).toString()
const day = (date) => new Date(`${date}T00:00:00Z`)

// Priorité et fréquence volontairement absentes : Google ne les lit pas.
function entry({ path, updated = DEFAULT, images = [] }) {
  return {
    url: url(path),
    lastModified: updated instanceof Date ? updated : day(updated),
    ...(images.length ? { images: images.map(url) } : {}),
  }
}

const photosOf = (service) => [
  ...(service.realisations?.pairs || []).flatMap((p) => [p.before, p.after]),
  ...(service.realisations?.photos || []).map((p) => p.src),
]

const srcOf = (item) => {
  const image = contentImage(item)
  return image ? [image.src] : []
}

export default function sitemap() {
  const articles = getPublishedArticles()
  const articleDate = (a) => (a.updatedDate ? day(a.updatedDate) : new Date(publishTime(a)))
  // Le sommaire des conseils change quand un article sort ou est revu.
  const latestArticle = new Date(Math.max(...articles.map((a) => articleDate(a).getTime())))

  return [
    ...STATIC_ROUTES.map(entry),
    ...SERVICE_PAGES.map((s) => entry({ path: `/prestations/${s.slug}`, updated: SERVICE_PAGES_UPDATED, images: photosOf(s) })),
    // Uniquement les communes qui ont leur propre page : Angers est portée par
    // l'accueil et les petites communes par GROUPED_COMMUNES_PATH (redirections
    // dans next.config.mjs — une URL redirigée n'a rien à faire dans un sitemap).
    ...STANDALONE_CITIES.map((c) =>
      entry({
        path: `/zone-intervention/${c.slug}`,
        updated: DEC_25,
        images: getPairsForCity(c.slug, 5).filter((p) => p.city === c.slug).flatMap((p) => [p.before, p.after]),
      })
    ),
    ...COMPARATIFS.map((c) => entry({ path: `/comparatifs/${c.slug}`, updated: c.updatedDate, images: srcOf(c) })),
    entry({ path: '/conseils', updated: latestArticle }),
    ...articles.map((a) => entry({ path: `/conseils/${a.slug}`, updated: articleDate(a), images: srcOf(a) })),
  ]
}
