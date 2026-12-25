// Publication programmée : un contenu daté dans le futur existe dans le code mais
// n'apparaît nulle part (listes, liens, sitemap, llms.txt) jusqu'au matin du jour J
// (6 h à Paris l'hiver, 7 h l'été). Les pages qui en
// dépendent se régénèrent toutes les heures (`revalidate = 3600`) : rien à
// redéployer pour qu'un article sorte.
export function publishTime(item) {
  return Date.parse(`${item.date}T05:00:00Z`)
}

export function isPublished(item, now = Date.now()) {
  return publishTime(item) <= now
}
