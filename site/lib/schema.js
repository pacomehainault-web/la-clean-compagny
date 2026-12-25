import { SITE, CONTACT, SOCIALS } from './constants'
import { CITIES, atCity } from './data/cities'
import { cityNode, knowsAbout } from './data/entities'
import {
  FORMULAS_PRICING,
  EXTERIOR_PRICING,
  CORRECTION_PRICING,
  LUSTRAGE_MINUTE_HIGHLIGHT,
  OPTICS_PRICING,
  MOTO_PRICING,
  PRICING_MATRIX,
} from './data/pricing'
import { OZONE_TREATMENT } from './data/services'
import { absoluteUrl } from './seo'
import { plainText } from './plainText'

// Identifiants stables des trois entités du site. Toutes les pages y renvoient
// par `@id` : Google et les IA comprennent qu'il s'agit partout de la même
// entreprise, du même Enzo et du même site.
const BUSINESS_ID = absoluteUrl('/#business')
const PERSON_ID = absoluteUrl('/#enzo-soldet')
const WEBSITE_ID = absoluteUrl('/#website')

const withoutQuery = (url) => url.split('?')[0]

const ALL_PRICES = Object.values(PRICING_MATRIX).flatMap((prices) => Object.values(prices))

// ⚠️ Pas de Review ni d'AggregateRating ici, volontairement : Google proscrit
// les avis "auto-déclarés" (non vérifiés par une plateforme tierce) sur les
// types LocalBusiness/Service, et peut pénaliser un site qui le fait. Les
// étoiles affichées sur le site (lib/data/reviews.js, ReviewsCarousel) restent
// un contenu éditorial classique, sans balisage schema.org — les vraies
// étoiles structurées viendront de la fiche Google Business, gérée par Google
// lui-même, jamais du site.
function businessNode() {
  return {
    // « AutoDetailing » n'existe pas dans schema.org : Google ignorait donc ce
    // bloc. AutoWash (sous-type de AutomotiveBusiness → LocalBusiness) est le
    // type officiel le plus proche d'une activité de nettoyage/detailing auto.
    '@type': 'AutoWash',
    '@id': BUSINESS_ID,
    name: SITE.name,
    // Google corrige souvent « Compagny » en « Company » (et certains avis
    // l'écrivent ainsi) : on déclare explicitement la variante pour qu'il la
    // rattache à la même entreprise.
    alternateName: 'La Clean Company',
    description: `${SITE.name} nettoie les voitures à domicile à ${CONTACT.city} et dans un rayon de ${CONTACT.radiusKm} km : nettoyage intérieur, lavage extérieur à la main, lustrage, polissage, traitement céramique, rénovation des phares, désinfection à l'ozone et nettoyage de canapés, matelas et tapis.`,
    slogan: SITE.slogan,
    url: SITE.url,
    telephone: CONTACT.phoneTel,
    email: CONTACT.email,
    logo: absoluteUrl('/images/logo/logo-la-clean-compagny.png'),
    image: [
      absoluteUrl('/opengraph-image.jpg'),
      absoluteUrl('/images/exterieur/bmw-m3-lavage-exterieur-angers.jpg'),
      absoluteUrl('/images/avant-apres/nettoyage-interieur-peugeot-308-angers-apres.jpg'),
    ],
    priceRange: `À partir de ${Math.min(...ALL_PRICES)} €`,
    currenciesAccepted: 'EUR',
    paymentAccepted: 'Espèces, virement bancaire',
    founder: { '@id': PERSON_ID },
    foundingDate: String(SITE.foundedYear),
    foundingLocation: cityNode(CITIES[0]),
    // Pas d'adresse postale publiée (entreprise sans point de vente physique,
    // intervention exclusivement à domicile) : on ne déclare que la ville et la
    // zone de service, conformément aux recommandations pour les "service-area
    // businesses" sans adresse publique.
    address: {
      '@type': 'PostalAddress',
      addressLocality: CONTACT.city,
      postalCode: '49000',
      addressRegion: 'Pays de la Loire',
      addressCountry: 'FR',
    },
    hasMap: CONTACT.googleMapsCidUrl,
    // Zone de service déclarée à la fois comme rayon (pratique pour les
    // moteurs de recherche qui savent exploiter un GeoCircle) et comme liste
    // nominative des communes couvertes, reliées à leur fiche Wikidata et
    // Wikipédia (lib/data/entities.js).
    areaServed: [
      {
        '@type': 'GeoCircle',
        geoMidpoint: { '@type': 'GeoCoordinates', latitude: 47.4784, longitude: -0.5632 },
        geoRadius: `${CONTACT.radiusKm}000`,
      },
      ...CITIES.map(cityNode),
    ],
    knowsAbout: knowsAbout(),
    sameAs: [
      withoutQuery(SOCIALS.instagram),
      withoutQuery(SOCIALS.tiktok),
      withoutQuery(SOCIALS.facebook),
      CONTACT.googleBusinessUrl,
      CONTACT.googleMapsCidUrl,
    ],
    vatID: SITE.vatNumber,
    taxID: SITE.siret,
    // Sur rendez-vous, du lundi au samedi (mêmes horaires que la réservation en ligne).
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'],
        opens: '08:00',
        closes: '19:00',
      },
    ],
  }
}

function personNode() {
  return {
    '@type': 'Person',
    '@id': PERSON_ID,
    name: SITE.gerant,
    jobTitle: `Fondateur et gérant de ${SITE.name}`,
    worksFor: { '@id': BUSINESS_ID },
    url: absoluteUrl('/notre-histoire'),
    image: absoluteUrl('/images/equipe/enzo-soldet-gerant-la-clean-compagny.jpg'),
    knowsAbout: knowsAbout(),
    sameAs: [SOCIALS.linkedin],
  }
}

// Nom du site affiché par Google au-dessus des résultats.
function websiteNode() {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: absoluteUrl('/'),
    name: SITE.name,
    alternateName: ['La Clean Company', 'lacleancompagny.com'],
    inLanguage: 'fr-FR',
    publisher: { '@id': BUSINESS_ID },
  }
}

// Posé sur toutes les pages (app/layout.js).
export function siteGraphSchema() {
  return { '@context': 'https://schema.org', '@graph': [businessNode(), personNode(), websiteNode()] }
}

// « Dès X € » : le prix réel dépend du gabarit et de l'état du véhicule. minPrice
// déclare un prix plancher, pas un tarif fixe, comme ce qu'affiche la page.
function priceOffer(prices, from) {
  const low = prices ? Math.min(...Object.values(prices)) : from
  return {
    '@type': 'Offer',
    priceCurrency: 'EUR',
    priceSpecification: { '@type': 'UnitPriceSpecification', price: low, minPrice: low, priceCurrency: 'EUR' },
  }
}

export function serviceSchema(service) {
  const photos = [
    ...(service.realisations?.pairs || []).map((p) => p.after),
    ...(service.realisations?.photos || []).map((p) => p.src),
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    '@id': absoluteUrl(`/prestations/${service.slug}#service`),
    name: service.h1,
    serviceType: service.name,
    description: service.metaDescription,
    url: absoluteUrl(`/prestations/${service.slug}`),
    provider: { '@id': BUSINESS_ID },
    ...(photos.length ? { image: photos.slice(0, 3).map(absoluteUrl) } : {}),
    // Toute la zone d'intervention, pas seulement Angers : chaque prestation
    // est proposée à l'identique dans toutes les communes de lib/data/cities.js.
    areaServed: CITIES.map(cityNode),
    ...(service.fromPrice ? { offers: priceOffer(null, service.fromPrice) } : {}),
  }
}

// Bloc Service d'une page commune (/zone-intervention/[ville]) : relie
// explicitement « nettoyage de voiture à domicile » + la commune + l'entreprise,
// avec la liste des prestations proposées sur place et leur prix plancher.
export function cityServiceSchema(city, services) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: `Nettoyage de voiture à domicile ${atCity(city)}`,
    serviceType: 'Nettoyage et detailing automobile à domicile',
    url: absoluteUrl(`/zone-intervention/${city.slug}`),
    provider: { '@id': BUSINESS_ID },
    areaServed: cityNode(city),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `Prestations ${atCity(city)}`,
      itemListElement: services.map((service) => ({
        ...(service.fromPrice ? priceOffer(null, service.fromPrice) : { '@type': 'Offer' }),
        itemOffered: {
          '@type': 'Service',
          name: `${service.name} ${atCity(city)}`,
          url: absoluteUrl(`/prestations/${service.slug}`),
        },
      })),
    },
  }
}

// Page /tarifs : le catalogue complet avec ses prix de départ.
export function priceListSchema() {
  const items = [
    ...FORMULAS_PRICING.map((f) => ({ name: `Nettoyage intérieur, formule ${f.name}`, prices: f.prices, path: '/prestations/nettoyage-interieur-voiture' })),
    ...EXTERIOR_PRICING.map((f) => ({ name: f.name, prices: f.prices, path: '/prestations/lavage-exterieur-domicile' })),
    ...CORRECTION_PRICING.map((f) => ({ name: f.name, prices: f.prices, path: '/prestations/lustrage-polissage' })),
    { name: LUSTRAGE_MINUTE_HIGHLIGHT.name, from: LUSTRAGE_MINUTE_HIGHLIGHT.fromPrice, path: '/prestations/lustrage-polissage' },
    { name: 'Rénovation des phares (la paire)', prices: Object.fromEntries(OPTICS_PRICING.levels.map((l) => [l.id, l.price])), path: '/prestations/renovation-optiques' },
    { name: OZONE_TREATMENT.name, from: OZONE_TREATMENT.basePrice, path: '/prestations/desinfection-ozone' },
    { name: 'Nettoyage moto', from: MOTO_PRICING.fromPrice, path: '/prestations/nettoyage-moto' },
  ]
  return {
    '@context': 'https://schema.org',
    '@type': 'OfferCatalog',
    '@id': absoluteUrl('/tarifs#catalogue'),
    name: `Tarifs de ${SITE.name} à ${CONTACT.city}`,
    url: absoluteUrl('/tarifs'),
    itemListElement: items.map((item) => ({
      ...priceOffer(item.prices, item.from),
      itemOffered: { '@type': 'Service', name: item.name, url: absoluteUrl(item.path), provider: { '@id': BUSINESS_ID } },
    })),
  }
}

export function faqPageSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: plainText(item.answer),
      },
    })),
  }
}

export function breadcrumbSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  }
}

export function itemListSchema(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      url: absoluteUrl(item.path),
    })),
  }
}

// Articles et comparatifs. L'auteur est la vraie personne du métier, reliée à sa
// fiche (`@id`), pas un simple nom.
export function articleSchema(article, { path, image, section, about }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title.slice(0, 110),
    description: article.metaDescription,
    datePublished: article.date,
    dateModified: article.updatedDate || article.date,
    ...(image ? { image: absoluteUrl(image.src) } : {}),
    ...(section ? { articleSection: section } : {}),
    ...(about?.length ? { about: knowsAbout(about) } : {}),
    author: { '@type': 'Person', '@id': PERSON_ID, name: SITE.gerant, url: absoluteUrl('/notre-histoire') },
    publisher: { '@id': BUSINESS_ID },
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: 'fr-FR',
    mainEntityOfPage: absoluteUrl(path),
  }
}

// « Notre histoire » : la fiche de la personne qui signe les articles. C'est la
// même entité que l'auteur et le fondateur, reliée par son `@id`.
export function profilePageSchema(path) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: absoluteUrl(path),
    mainEntity: { '@type': 'Person', '@id': PERSON_ID, name: SITE.gerant },
    isPartOf: { '@id': WEBSITE_ID },
    inLanguage: 'fr-FR',
  }
}

// Photos réelles d'une page (galerie, avant/après) : la légende dit ce que montre
// chaque image, le crédit à qui elle appartient.
export function imageGallerySchema({ path, name, images }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ImageGallery',
    name,
    url: absoluteUrl(path),
    image: images.map((img) => ({
      '@type': 'ImageObject',
      contentUrl: absoluteUrl(img.src),
      caption: img.caption,
      creator: { '@id': BUSINESS_ID },
      creditText: SITE.name,
      copyrightNotice: SITE.name,
    })),
  }
}
