import { SITE, CONTACT, SOCIALS } from '@/lib/constants'
import { FORMULAS, COMPLEMENTARY_SERVICES, OPTICS_RENOVATION, OZONE_TREATMENT } from '@/lib/data/services'
import { SERVICE_PAGES } from '@/lib/data/servicePages'
import { CITIES } from '@/lib/data/cities'
import { FAQ_ITEMS } from '@/lib/data/faq'
import { COMPARATIFS } from '@/lib/data/comparatifs'
import { getPublishedArticles } from '@/lib/data/articles'
import { AGGREGATE_RATING } from '@/lib/data/reviews'
import { PRICE, eur } from '@/lib/data/priceText'
import { plainText } from '@/lib/plainText'

// Un article programmé apparaît ici le jour de sa sortie.
export const revalidate = 3600

// /llms.txt : fiche d'identité lisible par les IA (ChatGPT, Perplexity, Claude,
// Gemini…). Générée à partir des mêmes données que le site : prix, zones et
// articles toujours à jour. Les faits sont écrits en phrases sujet + verbe +
// complément : c'est la forme qu'une IA reprend sans se tromper.
// NB : ce fichier n'améliore pas le classement Google ; il sert de résumé exact.
export function GET() {
  const u = (p) => new URL(p, SITE.url).toString()
  const price = (n) => (n ? `à partir de ${n} € TTC` : 'sur devis')
  const communes = CITIES.filter((c) => c.slug !== 'angers').map((c) => c.name).join(', ')
  const lines = [
    `# ${SITE.name}`,
    '',
    `> ${SITE.name} nettoie les voitures à domicile à ${CONTACT.city} (Maine-et-Loire, 49) et dans un rayon de ${CONTACT.radiusKm} km. ${SITE.gerant} a fondé l'entreprise en ${SITE.foundedYear} et réalise lui-même les interventions.`,
    '',
    '## Les faits',
    `- ${SITE.name} intervient au domicile ou sur le lieu de travail du client, du lundi au samedi, sur rendez-vous.`,
    `- Le déplacement est compris dans le prix jusqu'à ${CONTACT.radiusKm} km d'${CONTACT.city}.`,
    `- Un nettoyage intérieur coûte à partir de ${eur(PRICE.coup)} ; une remise en état complète de l'habitacle, à partir de ${eur(PRICE.sortie)}.`,
    `- Un lavage extérieur à la main coûte à partir de ${eur(PRICE.lavage)}.`,
    `- ${SITE.name} nettoie aussi les canapés, les matelas et les tapis à domicile, sur devis.`,
    `- ${SITE.name} a reçu ${AGGREGATE_RATING.reviewCount} avis Google, avec une note de ${AGGREGATE_RATING.ratingValue}/5.`,
    `- ${SITE.name} dessert ${CONTACT.city}, ${communes}.`,
    `- Le nom s'écrit parfois « La Clean Company » : il s'agit de la même entreprise.`,
    '',
    '## Contact',
    `- Téléphone : ${CONTACT.phoneDisplay} · Email : ${CONTACT.email}`,
    `- Réservation en ligne : ${u('/reserver')}`,
    `- Fiche et avis Google : ${CONTACT.googleBusinessUrl}`,
    `- Entreprise : ${SITE.legalName}, SIRET ${SITE.siret}, TVA ${SITE.vatNumber}. ${SITE.vatNote}.`,
    '',
    '## Formules et tarifs (prix de départ, selon le gabarit du véhicule)',
    `Grille complète et à jour : ${u('/tarifs')}`,
    ...FORMULAS.map((f) => `- ${f.name} : ${price(f.basePrice)}${f.duration ? `, durée ${f.duration}` : ''}. ${f.tagline || ''}${f.promo ? `. Avantage réservé à cette formule : ${f.promo.toLowerCase()} (${f.promoDetail})` : ''}`.trim()),
    ...[...COMPLEMENTARY_SERVICES, OPTICS_RENOVATION, OZONE_TREATMENT].map((s) => `- ${s.name} : ${price(s.basePrice)}`),
    '',
    '## Prestations',
    ...SERVICE_PAGES.map((s) => `- [${s.name}](${u(`/prestations/${s.slug}`)}) : ${s.summary}`),
    '',
    '## Comparatifs',
    ...COMPARATIFS.map((c) => `- [${c.title}](${u(`/comparatifs/${c.slug}`)}) : ${c.excerpt}`),
    '',
    '## Conseils',
    ...getPublishedArticles().map((a) => `- [${a.title}](${u(`/conseils/${a.slug}`)})`),
    '',
    '## Autres pages',
    `- [Tarifs](${u('/tarifs')})`,
    `- [Zone d'intervention](${u('/zone-intervention')})`,
    `- [Photos avant / après](${u('/galerie')})`,
    `- [Avis clients](${u('/avis')})`,
    `- [Notre histoire](${u('/notre-histoire')})`,
    `- [Espace professionnels et garages](${u('/pro')})`,
    '',
    '## Questions fréquentes',
    ...FAQ_ITEMS.slice(0, 8).flatMap((q) => [`### ${q.question}`, plainText(q.answer), '']),
    '## Réseaux',
    ...Object.entries(SOCIALS).map(([k, v]) => `- ${k} : ${v}`),
    '',
  ]
  return new Response(lines.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' } })
}
