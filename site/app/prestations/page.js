import Image from 'next/image'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import PricingMatrixTable from '@/components/PricingMatrixTable'
import SubscriptionSection from '@/components/SubscriptionSection'
import JsonLd from '@/components/JsonLd'
import { IconArrowRight } from '@/components/Icons'
import { SERVICE_PAGES } from '@/lib/data/servicePages'
import { FORMULAS_PRICING, PRESTIGE_SECTION } from '@/lib/data/pricing'
import { telLink, CONTACT } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'
import { breadcrumbSchema, itemListSchema } from '@/lib/schema'
import styles from './page.module.css'

// Sommaire des prestations : quoi, pour qui, et la page de détail. Tous les prix
// sont sur /tarifs (une page = une question), sauf les deux formules principales.
export const metadata = buildMetadata({
  title: 'Prestations : nettoyage et detailing auto à domicile à Angers',
  absoluteTitle: true,
  description:
    'Nettoyage intérieur, lavage à la main, lustrage, céramique, phares, ozone, moto, canapé : toutes nos prestations à domicile à Angers et leur prix de départ.',
  path: '/prestations',
})

const GROUPS = [
  {
    title: "L'intérieur de votre voiture",
    slugs: ['nettoyage-interieur-voiture', 'desinfection-ozone'],
  },
  {
    title: 'La carrosserie et les phares',
    slugs: ['lavage-exterieur-domicile', 'lustrage-polissage', 'traitement-ceramique', 'renovation-optiques', 'detailing-automobile'],
  },
  {
    title: 'Votre moto et les textiles de la maison',
    slugs: ['nettoyage-moto', 'nettoyage-canape', 'nettoyage-matelas', 'nettoyage-tapis', 'nettoyage-canape-matelas'],
  },
].map((g) => ({ ...g, services: g.slugs.map((slug) => SERVICE_PAGES.find((s) => s.slug === slug)) }))

export default function PrestationsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Prestations', path: '/prestations' },
        ])}
      />
      <JsonLd data={itemListSchema(SERVICE_PAGES.map((s) => ({ name: s.name, path: `/prestations/${s.slug}` })))} />
      <PageHero
        eyebrow="Prestations"
        title="Nettoyage et detailing automobile, chez vous"
        lead={`Choisissez ce qu'il faut à votre voiture, à votre moto ou à votre canapé. Nous venons à ${CONTACT.city} et jusqu'à ${CONTACT.radiusKm} km, déplacement compris.`}
        breadcrumb={[{ label: 'Prestations' }]}
      />

      <section className="section-tight section-alt">
        <div className="container">
          {GROUPS.map((group) => (
            <div className={styles.group} key={group.title}>
              <h2 className={styles.groupTitle}>{group.title}</h2>
              <div className={styles.serviceGrid}>
                {group.services.map((s) => (
                  <Link href={`/prestations/${s.slug}`} className={styles.hubCard} key={s.slug}>
                    <span className={styles.hubCardTop}>
                      <span className={styles.hubCardName}>{s.name}</span>
                      <span className={styles.hubCardPrice}>{s.priceLine}</span>
                    </span>
                    <span className={styles.hubCardText}>{s.summary}</span>
                  </Link>
                ))}
              </div>
            </div>
          ))}
          <div className={styles.hubCtas}>
            <Link href="/tarifs" className="btn btn-outline">
              Tous les tarifs par véhicule
            </Link>
            <Link href="/reserver" className="btn btn-cta">
              Réserver en ligne
              <IconArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>

      <section className="section" id="formules">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">Formules habitacle</span>
            <h2>Nos deux formules principales</h2>
            <p className={styles.sectionText}>
              La plupart des voitures ont besoin de l&apos;une ou de l&apos;autre. Elles sont comparées ligne par ligne
              dans{' '}
              <Link href="/comparatifs/coup-de-propre-ou-sortie-de-concession">Coup de Propre ou Sortie de Concession</Link>.
            </p>
          </div>
          <PricingMatrixTable services={FORMULAS_PRICING} />
        </div>
      </section>

      <div id="abonnements">
        <SubscriptionSection />
      </div>

      <section className="section" id="prestige">
        <div className="container">
          <div className={styles.prestigeBanner}>
            <div className={styles.prestigeImage}>
              <Image
                src="/images/exterieur/ferrari-jaune-lavage-mousse-angers.jpg"
                alt="Ferrari jaune recouverte de mousse active lors d'un lavage prestige La Clean Compagny"
                fill
                sizes="(max-width: 900px) 100vw, 1100px"
              />
            </div>
            <div className={styles.prestigeContent}>
              <span className="eyebrow">{PRESTIGE_SECTION.eyebrow}</span>
              <h2 style={{ marginTop: 14 }}>{PRESTIGE_SECTION.title}</h2>
              <p className={styles.prestigeBrands}>{PRESTIGE_SECTION.brands.join(' · ')}</p>
              <p className="lead" style={{ marginTop: 20, maxWidth: 640, marginInline: 'auto' }}>
                {PRESTIGE_SECTION.text}
              </p>
              <div className={styles.prestigePriceRow}>
                <span>à partir de</span>
                <strong>{PRESTIGE_SECTION.fromPrice} €</strong>
              </div>
              <p className={styles.prestigeNote}>{PRESTIGE_SECTION.note}</p>
              <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
                <Link href="/reserver" className="btn btn-cta">
                  Demander mon devis Prestige
                  <IconArrowRight size={18} />
                </Link>
                <a href={telLink()} className="btn btn-outline">
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.ctaBanner}>
            <h2>Votre prix en quelques clics</h2>
            <p className="lead">
              Indiquez votre véhicule et la prestation : le prix s&apos;affiche tout de suite, avec les créneaux libres.
            </p>
            <div className={styles.ctaActions}>
              <Link href="/reserver" className="btn btn-cta">
                Voir les tarifs et réserver
                <IconArrowRight size={18} />
              </Link>
              <a href={telLink()} className="btn btn-outline">
                {CONTACT.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
