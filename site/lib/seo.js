import { SITE } from './constants'

export function absoluteUrl(path = '') {
  return new URL(path, SITE.url).toString()
}

// `absoluteTitle` : titre utilisé tel quel, sans « | La Clean Compagny ». Pour les
// titres qui reprennent une question longue (articles, comparatifs, tarifs) :
// Google affiche déjà le nom du site à part, et coupe vers 60 caractères.
// `article` : { publishedTime, modifiedTime } pour les pages éditoriales.
export function buildMetadata({ title, description, path = '/', image, imageAlt, noIndex = false, absoluteTitle = false, article }) {
  const url = absoluteUrl(path)
  const ogImage = image
    ? { url: absoluteUrl(image), alt: imageAlt || title }
    : { url: absoluteUrl('/opengraph-image.jpg'), width: 1200, height: 630, alt: `${SITE.name} — ${SITE.slogan}` }

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          // Autorise Google à afficher les grandes photos (résultats, Discover)
          // et des extraits aussi longs qu'il le juge utile.
          googleBot: { index: true, follow: true, 'max-image-preview': 'large', 'max-snippet': -1, 'max-video-preview': -1 },
        },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      images: [ogImage],
      locale: 'fr_FR',
      ...(article ? { type: 'article', ...article } : { type: 'website' }),
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [ogImage.url],
    },
  }
}
