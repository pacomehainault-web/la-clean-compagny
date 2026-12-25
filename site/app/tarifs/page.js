import Link from 'next/link'
import PageHero from '@/components/PageHero'
import PricingMatrixTable from '@/components/PricingMatrixTable'
import FAQAccordion from '@/components/FAQAccordion'
import ClusterLinks from '@/components/ClusterLinks'
import ReviewCards from '@/components/ReviewCards'
import LeadForm from '@/components/LeadForm'
import JsonLd from '@/components/JsonLd'
import { IconArrowRight, IconCheck } from '@/components/Icons'
import {
  VEHICLE_TIERS,
  PRICED_TIER_IDS,
  PRICING_MATRIX,
  FORMULAS_PRICING,
  EXTERIOR_PRICING,
  EXTERIOR_PROMO_PRICES,
  CORRECTION_PRICING,
  CORRECTION_PRESTIGE,
  LUSTRAGE_MINUTE_HIGHLIGHT,
  OPTICS_PRICING,
  MOTO_PRICING,
  ADDITIONAL_CARE,
  PRESTIGE_SECTION,
  PASS_TIERS,
  PASS_6_MOIS,
  PASS_3_MOIS,
  PRICING_NOTES,
  PRICING_TERMS,
} from '@/lib/data/pricing'
import { OZONE_TREATMENT, LUSTRAGE_REQUIRES_NOTE } from '@/lib/data/services'
import { PRICE, eur } from '@/lib/data/priceText'
import { getClusterOfPillar } from '@/lib/clusterContent'
import { CONTACT, SITE, telLink } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'
import { fr } from '@/lib/typo'
import { breadcrumbSchema, faqPageSchema, priceListSchema } from '@/lib/schema'
import service from '../prestations/[service]/page.module.css'
import styles from './page.module.css'

// La page qui répond à « combien ça coûte ? ». Tout est calculé depuis
// lib/data/pricing.js : changer un prix là-bas met à jour les tableaux, les
// budgets, les phrases, le titre et les données structurées d'ici.
// Règle du site : jamais de prix fixe, toujours « dès » ou « à partir de ».
//
// Régénérée chaque jour : l'année du titre change toute seule au 1er janvier.
export const revalidate = 86400

const from = (amount) => `dès ${eur(amount)}`
const TIER_LABEL = Object.fromEntries(VEHICLE_TIERS.map((t) => [t.id, t.label]))

// Le total « intérieur complet + lavage extérieur à −50 % », par gabarit.
const fullTotal = (tier) => PRICING_MATRIX['sortie-concession'][tier] + EXTERIOR_PROMO_PRICES[tier]

export function generateMetadata() {
  const year = new Date().getFullYear()
  return buildMetadata({
    title: `Prix nettoyage voiture à Angers en ${year} : tous les tarifs`,
    absoluteTitle: true,
    description: `Nettoyage de voiture à Angers, prix ${year} : intérieur ${from(PRICE.coup)}, remise à neuf ${from(PRICE.sortie)}, lavage extérieur ${from(PRICE.lavage)}. Par véhicule, déplacement compris.`,
    path: '/tarifs',
  })
}

// Budgets réels par situation : la somme des prestations, calculée par gabarit.
const BUDGETS = [
  {
    name: 'Entretien courant',
    detail: 'Coup de Propre : aspiration, plastiques, vitres, tapis',
    price: (t) => PRICING_MATRIX['coup-de-propre'][t],
  },
  {
    name: 'Intérieur et extérieur',
    detail: 'Coup de Propre et lavage extérieur',
    price: (t) => PRICING_MATRIX['coup-de-propre'][t] + PRICING_MATRIX['lavage-exterieur'][t],
  },
  {
    name: 'Remise à neuf complète',
    detail: 'Sortie de Concession et lavage extérieur à −50 %',
    price: fullTotal,
  },
  {
    name: 'Avant une vente ou une fin de LOA',
    detail: 'Remise à neuf complète et lustrage minute',
    price: (t) => fullTotal(t) + PRICE.minute,
  },
  {
    name: 'Voiture de fumeur ou odeur tenace',
    detail: "Coup de Propre et désinfection à l'ozone",
    price: (t) => PRICING_MATRIX['coup-de-propre'][t] + PRICE.ozone,
  },
]

const OTHERS = [
  { name: LUSTRAGE_MINUTE_HIGHLIGHT.name, price: from(PRICE.minute), href: '/prestations/lustrage-polissage' },
  {
    name: 'Rénovation des phares (la paire)',
    price: from(PRICE.phares),
    note: OPTICS_PRICING.levels.map((l) => `${l.label.toLowerCase()} ${from(l.price)}`).join(', '),
    href: '/prestations/renovation-optiques',
  },
  { name: OZONE_TREATMENT.name, price: from(PRICE.ozone), href: '/prestations/desinfection-ozone' },
  ...ADDITIONAL_CARE.map((c) => ({ name: c.name, price: c.priceOnRequest ? 'sur devis' : from(c.price) })),
  { name: 'Nettoyage moto', price: from(MOTO_PRICING.fromPrice), href: '/prestations/nettoyage-moto' },
  { name: CORRECTION_PRESTIGE.name, price: from(CORRECTION_PRESTIGE.fromPrice), href: '/prestations/lustrage-polissage' },
  { name: 'Véhicule de prestige, nettoyage approfondi', price: from(PRESTIGE_SECTION.fromPrice), href: '/prestations#prestige' },
  { name: 'Traitement céramique', price: 'sur devis', href: '/prestations/traitement-ceramique' },
  { name: 'Nettoyage moteur', price: 'sur devis' },
  { name: 'Canapé, matelas, tapis', price: 'sur devis, sur photo', href: '/prestations/nettoyage-canape-matelas' },
]

const INCLUDED = [
  `Le déplacement, à ${CONTACT.city} et jusqu'à ${CONTACT.radiusKm} km`,
  'Les produits et tout le matériel',
  "Un contrôle du résultat avec vous avant de partir",
  'Vos photos avant et après, et votre facture',
]

const FACTORS = [
  { title: 'La taille du véhicule', text: "Une citadine a moins de surface qu'un sept places. C'est le premier critère, et le seul qui change la grille." },
  { title: "L'état de départ", text: "Des poils incrustés, une moquette tachée ou une boue sèche demandent plus de temps. Nous vous donnons le prix avant de commencer, photos à l'appui." },
  { title: 'Les options', text: 'Ozone, cuir, sièges tachés, lustrage : chaque option a son prix, et aucune n’est ajoutée sans votre accord.' },
]

const FAQ = [
  {
    question: "Quel est le prix d'un nettoyage complet de voiture à Angers ?",
    answer: `Intérieur et extérieur, comptez à partir de ${eur(fullTotal('citadine'))} pour une citadine, de ${eur(fullTotal('compacte-berline'))} pour une berline, de ${eur(fullTotal('suv-break'))} pour un SUV et de ${eur(fullTotal('grand-suv'))} pour un grand SUV. Ce total comprend la formule Sortie de Concession et le lavage extérieur à moitié prix.`,
  },
  {
    question: 'Combien coûte une entreprise de nettoyage de voiture à Angers ?',
    answer: `Chez La Clean Compagny, à partir de ${eur(PRICE.lavage)} pour un lavage extérieur, de ${eur(PRICE.coup)} pour un nettoyage intérieur et de ${eur(PRICE.sortie)} pour une remise en état complète de l'habitacle. En France, un nettoyage complet à domicile se situe le plus souvent entre 80 et 200 €.`,
  },
  {
    question: 'Quel budget prévoir pour un simple lavage auto ?',
    answer: `En station, 7 à 22 € pour un passage de rouleaux. À la main et à domicile, à partir de ${eur(PRICE.lavage)} pour une citadine, avec prélavage, jantes et séchage. Les deux solutions sont comparées dans [domicile ou station de lavage](/comparatifs/domicile-ou-station-de-lavage).`,
  },
  {
    question: 'Y a-t-il des frais de déplacement ?',
    answer: `Non, le déplacement est compris à ${CONTACT.city} et dans un rayon de ${CONTACT.radiusKm} km, dans toutes les communes de notre [zone d'intervention](/zone-intervention).`,
  },
  {
    question: 'Le prix peut-il changer le jour du rendez-vous ?',
    answer: "Seulement si l'état du véhicule ne correspond pas à ce qui était prévu, et toujours avec votre accord avant de commencer. Une ou deux photos envoyées à l'avance évitent toute surprise.",
  },
  {
    question: 'Quels moyens de paiement acceptez-vous ?',
    answer: `Les espèces et le virement bancaire. Les prix affichés sont TTC, TVA de 20 % comprise, et une facture vous est remise.`,
  },
  {
    question: 'Proposez-vous des prix pour les entreprises et les flottes ?',
    answer: 'Oui, avec facturation groupée et tarifs dégressifs selon le nombre de véhicules. Tout est sur notre [espace professionnels](/pro).',
  },
  {
    question: 'Peut-on offrir un nettoyage de voiture ?',
    answer: 'Oui, avec un [bon cadeau](/bons-cadeaux) : vous choisissez la prestation, la personne réserve le créneau qui lui convient.',
  },
]

function LinkedName({ item }) {
  return item.href ? <Link href={item.href}>{item.name}</Link> : item.name
}

export default function TarifsPage() {
  const year = new Date().getFullYear()

  return (
    <>
      <JsonLd data={priceListSchema()} />
      <JsonLd data={faqPageSchema(FAQ)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Tarifs', path: '/tarifs' },
        ])}
      />

      <PageHero
        eyebrow={`Tarifs ${year}`}
        title="Prix d'un nettoyage de voiture à Angers"
        lead={`À Angers, un nettoyage intérieur de voiture coûte à partir de ${eur(PRICE.coup)}, une remise en état complète à partir de ${eur(PRICE.sortie)}, et un lavage extérieur à partir de ${eur(PRICE.lavage)}. Le prix dépend du véhicule, et le déplacement est compris jusqu'à ${CONTACT.radiusKm} km.`}
        breadcrumb={[{ label: 'Tarifs' }]}
      />

      {/* 1. La réponse la plus demandée : combien, au total, dans mon cas ? */}
      <section className="section-tight section-alt">
        <div className="container">
          <div className={service.sectionHead}>
            <h2>Votre budget selon la situation</h2>
            <p className={styles.sub}>Le total, options comprises. Ce sont des prix de départ, confirmés avant l&apos;intervention.</p>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Votre situation</th>
                  {PRICED_TIER_IDS.map((t) => (
                    <th scope="col" key={t}>
                      {TIER_LABEL[t]}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {BUDGETS.map((b) => (
                  <tr key={b.name}>
                    <th scope="row">
                      {b.name}
                      <span>{fr(b.detail)}</span>
                    </th>
                    {PRICED_TIER_IDS.map((t) => (
                      <td key={t} data-label={TIER_LABEL[t]}>
                        {fr(from(b.price(t)))}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className={styles.ctas}>
            <Link href="/reserver" className="btn btn-cta">
              Réserver en ligne
              <IconArrowRight size={18} />
            </Link>
            <a href={telLink()} className="btn btn-outline">
              {CONTACT.phoneDisplay}
            </a>
            <Link href="/comparatifs/coup-de-propre-ou-sortie-de-concession" className={styles.textLink}>
              Quelle formule choisir ?
            </Link>
          </div>
        </div>
      </section>

      {/* 2. La grille complète */}
      <section className="section-tight" id="formules">
        <div className="container">
          <div className={service.sectionHead}>
            <h2>Nettoyage intérieur&nbsp;: deux formules</h2>
            <p className={styles.sub}>
              Le contenu de chaque formule est détaillé sur la page{' '}
              <Link href="/prestations/nettoyage-interieur-voiture">nettoyage intérieur de voiture à Angers</Link>.
            </p>
          </div>
          <PricingMatrixTable services={FORMULAS_PRICING} />
        </div>
      </section>

      <section className="section-tight section-alt" id="exterieur">
        <div className="container">
          <div className={service.sectionHead}>
            <h2>Lavage extérieur et décontamination</h2>
            <p className={styles.sub}>
              Un <Link href="/prestations/lavage-exterieur-domicile">lavage à la main devant chez vous</Link>, sans rouleaux ni brosses.
            </p>
          </div>
          <PricingMatrixTable services={EXTERIOR_PRICING} />
        </div>
      </section>

      <section className="section-tight" id="lustrage">
        <div className="container">
          <div className={service.sectionHead}>
            <h2>Lustrage et polissage de carrosserie</h2>
            <p className={styles.sub}>
              Les différences sont expliquées sur la page <Link href="/prestations/lustrage-polissage">lustrage et polissage</Link>.
            </p>
          </div>
          <PricingMatrixTable services={CORRECTION_PRICING} />
          <p className={styles.note}>
            {LUSTRAGE_REQUIRES_NOTE} {PRICING_NOTES.decontaminationInLustrage}
          </p>
        </div>
      </section>

      <section className="section-tight section-alt" id="options">
        <div className="container">
          <div className={service.sectionHead}>
            <h2>Options et autres prestations</h2>
            <p className={styles.sub}>À ajouter à une formule, ou à réserver seules.</p>
          </div>
          <ul className={styles.priceList}>
            {OTHERS.map((o) => (
              <li key={o.name}>
                <span>
                  <LinkedName item={o} />
                  {o.note && <small>{o.note}</small>}
                </span>
                <strong>{fr(o.price)}</strong>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section-tight" id="abonnements">
        <div className="container">
          <div className={service.sectionHead}>
            <h2>Pass Entretien&nbsp;: deux ou quatre passages par an</h2>
            <p className={styles.sub}>
              Un contrat de 12 mois, sans supplément lié à l&apos;état du véhicule. Ce que comprend chaque Pass est détaillé sur la page{' '}
              <Link href="/prestations#abonnements">prestations</Link>.
            </p>
          </div>
          <div className={styles.tableWrap}>
            <table className={styles.table}>
              <thead>
                <tr>
                  <th scope="col">Votre véhicule</th>
                  <th scope="col">{PASS_6_MOIS.passagesPerYear} passages, prix par an</th>
                  <th scope="col">{PASS_3_MOIS.passagesPerYear} passages, prix par an</th>
                </tr>
              </thead>
              <tbody>
                {PASS_TIERS.map((t) => (
                  <tr key={t.id}>
                    <th scope="row">{t.label}</th>
                    <td data-label={`${PASS_6_MOIS.passagesPerYear} passages, prix par an`}>{fr(from(PASS_6_MOIS.prices[t.id]))}</td>
                    <td data-label={`${PASS_3_MOIS.passagesPerYear} passages, prix par an`}>{fr(from(PASS_3_MOIS.prices[t.id]))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Ce qui fait bouger le prix */}
      <section className="section-tight section-alt">
        <div className={`container ${styles.split}`}>
          <div>
            <h2>Ce qui fait varier le prix</h2>
            <dl className={styles.factors}>
              {FACTORS.map((f) => (
                <div key={f.title}>
                  <dt>{f.title}</dt>
                  <dd>{f.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div>
            <h2>Toujours compris</h2>
            <ul className={styles.included}>
              {INCLUDED.map((i) => (
                <li key={i}>
                  <IconCheck size={20} />
                  {fr(i)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className={service.sectionHead}>
            <h2>Vos questions sur les prix</h2>
          </div>
          <FAQAccordion items={FAQ} />
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container">
          <div className={service.sectionHead}>
            <h2>L&apos;avis de nos clients</h2>
          </div>
          <ReviewCards offset={2} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container" style={{ maxWidth: 1000 }}>
          <ClusterLinks cluster={getClusterOfPillar('/tarifs')} current="/tarifs" title="Pour choisir et bien préparer" />
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className={`container ${service.finalGrid}`}>
          <div className={service.finalText}>
            <h2>Un prix ferme pour votre voiture</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Laissez votre numéro et votre modèle : Enzo vous rappelle sous 24h ouvrées avec le prix exact.
            </p>
            <div className={styles.terms}>
              <p>Conditions tarifaires</p>
              <ul>
                {PRICING_TERMS.map((term) => (
                  <li key={term}>{term}</li>
                ))}
              </ul>
              <p className={styles.vat}>{SITE.vatNote}.</p>
            </div>
          </div>
          <div className={service.finalForm}>
            <LeadForm variant="dark" source="tarifs" title="Recevoir mon prix" withVehicle />
          </div>
        </div>
      </section>
    </>
  )
}
