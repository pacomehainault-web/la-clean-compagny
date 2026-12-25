import Link from 'next/link'
import PageHero from '@/components/PageHero'
import GoogleMapEmbed from '@/components/GoogleMapEmbed'
import StaticBeforeAfterGallery from '@/components/StaticBeforeAfterGallery'
import JsonLd from '@/components/JsonLd'
import { IconMapPin, IconArrowRight } from '@/components/Icons'
import { CITIES, cityHref } from '@/lib/data/cities'
import { CONTACT, telLink } from '@/lib/constants'
import { BEFORE_AFTER_PAIRS } from '@/lib/data/beforeAfter'
import { buildMetadata } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'
import { fr } from '@/lib/typo'
import styles from './page.module.css'

export const metadata = buildMetadata({
  title: 'Zone d’intervention : Angers et 30 km alentour',
  description:
    "La Clean Compagny intervient à Angers et jusqu'à 30 km, déplacement compris : Trélazé, Avrillé, Les Ponts-de-Cé, Bouchemaine, Beaucouzé et leurs voisines.",
  path: '/zone-intervention',
})

// Voitures dont on sait dans quelle commune elles ont été nettoyées.
const LOCAL_PAIRS = BEFORE_AFTER_PAIRS.filter((p) => p.city).slice(0, 8)

const SAME_EVERYWHERE = [
  { title: 'Le même prix partout', text: `Les tarifs sont identiques à ${CONTACT.city} et à ${CONTACT.radiusKm} km : le déplacement est compris.` },
  { title: 'Le même matériel', text: "Aspirateur, injecteur-extracteur, produits, réserve d'eau : nous apportons tout. Certaines prestations demandent seulement une prise électrique à proximité." },
  { title: 'Une place suffit', text: "Cour, allée, parking de résidence ou d'entreprise : il faut pouvoir tourner autour de la voiture." },
]

export default function ZoneInterventionPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: "Zone d'intervention", path: '/zone-intervention' },
        ])}
      />
      <PageHero
        eyebrow="Zone d'intervention"
        title={`Nettoyage de voiture à Angers et jusqu'à ${CONTACT.radiusKm} km`}
        lead="La Clean Compagny vient chez vous ou sur votre lieu de travail, dans toutes les communes autour d'Angers, sans frais de déplacement."
        breadcrumb={[{ label: "Zone d'intervention" }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.layout}>
            <div>
              <div className={styles.cityGrid}>
                {CITIES.map((c) => (
                  <Link href={cityHref(c)} className={styles.cityCard} key={c.slug}>
                    <span className={styles.cityName}>
                      <IconMapPin size={14} style={{ marginRight: 8, verticalAlign: '-2px', color: 'var(--color-brand-blue)' }} />
                      {c.name}
                    </span>
                    <span className={styles.cityDistance}>{c.distanceKm === 0 ? 'Base' : `~ ${c.distanceKm} km`}</span>
                  </Link>
                ))}
              </div>
              <p className="lead" style={{ marginTop: 28 }}>
                Votre commune n&apos;apparaît pas dans la liste&nbsp;? Contactez-nous&nbsp;: si vous êtes
                dans un rayon de {CONTACT.radiusKm}&nbsp;km autour d&apos;Angers, nous pouvons très
                probablement intervenir chez vous.
              </p>
              <div style={{ marginTop: 24, display: 'flex', gap: 14, flexWrap: 'wrap' }}>
                <Link href="/reserver" className="btn btn-cta">
                  Voir les tarifs et réserver
                  <IconArrowRight size={18} />
                </Link>
                <a href={telLink()} className="btn btn-outline">
                  {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>
            <GoogleMapEmbed height={480} />
          </div>
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container">
          <h2>Ce qui ne change pas d&apos;une commune à l&apos;autre</h2>
          <dl className={styles.same}>
            {SAME_EVERYWHERE.map((s) => (
              <div key={s.title}>
                <dt>{s.title}</dt>
                <dd>{fr(s.text)}</dd>
              </div>
            ))}
          </dl>
          <p className={styles.sameNote}>
            Tous les montants par type de véhicule sont sur la page <Link href="/tarifs">tarifs</Link>, et chaque prestation est
            expliquée sur la page <Link href="/prestations">prestations</Link>.
          </p>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <h2 style={{ marginBottom: 28 }}>Des voitures nettoyées près de chez vous</h2>
          <StaticBeforeAfterGallery pairs={LOCAL_PAIRS} />
        </div>
      </section>
    </>
  )
}
