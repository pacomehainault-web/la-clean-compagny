import { CLUSTERS } from './data/clusters'
import { getPublishedArticle, contentImage } from './data/articles'
import { getComparatif } from './data/comparatifs'

// Contenus visibles d'une grappe, prêts à afficher en cartes : les comparatifs
// d'abord (ils aident à choisir), puis les articles déjà publiés.
export function clusterItems(cluster, { exclude } = {}) {
  if (!cluster) return []
  const comparatifs = cluster.comparatifs
    .map(getComparatif)
    .filter(Boolean)
    .map((c) => ({ href: `/comparatifs/${c.slug}`, title: c.title, excerpt: c.excerpt, tag: 'Comparatif', image: contentImage(c) }))
  const articles = cluster.articles
    .map((slug) => getPublishedArticle(slug))
    .filter(Boolean)
    .map((a) => ({ href: `/conseils/${a.slug}`, title: a.title, excerpt: a.excerpt, tag: `${a.readTime} de lecture`, image: contentImage(a) }))
  return [...comparatifs, ...articles].filter((item) => item.href !== exclude)
}

// Grappe dont la page donnée est le pilier (ex. /tarifs, une page prestation).
export function getClusterOfPillar(href) {
  return CLUSTERS.find((c) => c.pillar.href === href) || null
}
