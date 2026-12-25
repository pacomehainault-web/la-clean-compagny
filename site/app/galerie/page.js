import Link from 'next/link'
import PageHero from '@/components/PageHero'
import BeforeAfterSlider from '@/components/BeforeAfterSlider'
import StaticBeforeAfterGallery from '@/components/StaticBeforeAfterGallery'
import PhotoGallery from '@/components/PhotoGallery'
import { IconArrowRight } from '@/components/Icons'
import { CONTACT, telLink } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'
import JsonLd from '@/components/JsonLd'
import { breadcrumbSchema, imageGallerySchema } from '@/lib/schema'
import { getRotatingIndex } from '@/lib/rotatingSelection'
import { BEFORE_AFTER_PAIRS } from '@/lib/data/beforeAfter'
import styles from './page.module.css'

export const metadata = buildMetadata({
  title: 'Nettoyage de voiture avant / après : nos photos à Angers',
  absoluteTitle: true,
  description: `Nettoyage de voiture avant / après : ${BEFORE_AFTER_PAIRS.length} comparaisons en photo, à Angers, Trélazé, Beaucouzé et alentour. Habitacles, sièges, moquettes et coffres.`,
  path: '/galerie',
  image: '/images/avant-apres/nettoyage-interieur-citroen-c4-picasso-angers-apres.jpg',
  imageAlt: 'Habitacle de Citroën C4 Picasso nettoyé à Trélazé',
})

// Régénère la page toutes les heures : suffisant pour suivre la rotation de
// l'avant/après en vedette (qui change tous les 2 jours, cf. lib/rotatingSelection).
export const revalidate = 3600

const EXTERIOR_PHOTOS = [
  { src: '/images/exterieur/porsche-911-gt3-polissage-showroom-angers.jpg', alt: 'Porsche 911 GT3 — polissage et brillance', caption: 'Porsche 911 GT3' },
  { src: '/images/exterieur/lamborghini-huracan-detailing-angers.jpg', alt: 'Lamborghini Huracán — detailing extérieur à Angers', caption: 'Lamborghini Huracán' },
  { src: '/images/exterieur/ferrari-california-lavage-prestige-angers.jpg', alt: 'Ferrari California — lavage prestige à Angers', caption: 'Ferrari California' },
  { src: '/images/exterieur/bmw-xm-detailing-exterieur-angers.jpg', alt: 'BMW XM — detailing extérieur à Angers', caption: 'BMW XM' },
  { src: '/images/exterieur/bmw-m3-lavage-exterieur-angers.jpg', alt: 'BMW M3 — lavage extérieur à Angers', caption: 'BMW M3' },
  { src: '/images/exterieur/ford-mustang-detailing-exterieur-angers.jpg', alt: 'Ford Mustang — detailing extérieur à Angers', caption: 'Ford Mustang' },
]

const INTERIOR_PHOTOS = [
  { src: '/images/interieur/aston-martin-vantage-s-nettoyage-interieur-angers.jpg', alt: 'Aston Martin Vantage S — nettoyage intérieur à Angers', caption: 'Aston Martin Vantage S' },
  { src: '/images/interieur/audi-rs6-dressing-habitacle-angers.jpg', alt: 'Audi RS6 — dressing habitacle à Angers', caption: 'Audi RS6' },
  { src: '/images/interieur/bmw-m3-g80-renovation-habitacle-angers.jpg', alt: 'BMW M3 G80 — rénovation habitacle à Angers', caption: 'BMW M3 G80' },
  { src: '/images/interieur/bmw-m3-nettoyage-interieur-angers.jpg', alt: 'BMW M3 — nettoyage intérieur à Angers', caption: 'BMW M3' },
  { src: '/images/interieur/bmw-x7-nettoyage-interieur-angers.jpg', alt: 'BMW X7 — nettoyage intérieur à Angers', caption: 'BMW X7' },
  { src: '/images/interieur/utilitaire-nettoyage-interieur-angers.jpg', alt: 'Véhicule utilitaire — nettoyage intérieur à Angers', caption: 'Utilitaire' },
]

export default function GaleriePage() {
  const featuredBeforeAfter = BEFORE_AFTER_PAIRS[getRotatingIndex(BEFORE_AFTER_PAIRS.length, { namespace: 'galerie' })]
  const otherPairs = BEFORE_AFTER_PAIRS.filter((p) => p.id !== featuredBeforeAfter.id)

  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Galerie', path: '/galerie' },
        ])}
      />
      <JsonLd
        data={imageGallerySchema({
          path: '/galerie',
          name: 'Nettoyage de voiture avant / après à Angers',
          images: BEFORE_AFTER_PAIRS.flatMap((p) => [
            { src: p.before, caption: `${p.alt}, avant` },
            { src: p.after, caption: `${p.alt}, après` },
          ]),
        })}
      />
      <PageHero
        eyebrow="Galerie"
        title="Nettoyage de voiture : avant et après"
        lead={`${BEFORE_AFTER_PAIRS.length} comparaisons en photo, prises avant et après notre passage, à Angers et dans les communes voisines.`}
        breadcrumb={[{ label: 'Galerie' }]}
      />

      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">En images</span>
            <h2>Avant / Après</h2>
          </div>
          <div className={styles.sliderSingle}>
            <BeforeAfterSlider
              key={featuredBeforeAfter.before}
              before={featuredBeforeAfter.before}
              after={featuredBeforeAfter.after}
              alt={featuredBeforeAfter.alt}
            />
          </div>
        </div>
      </section>

      <section className="section section-alt">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">Résultats en images</span>
            <h2>Toutes nos voitures avant / après</h2>
          </div>
          <StaticBeforeAfterGallery pairs={otherPairs} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">Extérieur</span>
            <h2>Carrosserie &amp; brillance</h2>
          </div>
          <PhotoGallery photos={EXTERIOR_PHOTOS} />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className={styles.sectionHead}>
            <span className="eyebrow">Intérieur</span>
            <h2>Habitacle &amp; sellerie</h2>
          </div>
          <PhotoGallery photos={INTERIOR_PHOTOS} />
        </div>
      </section>

      <section className="section section-alt">
        <div className="container" style={{ textAlign: 'center' }}>
          <span className="eyebrow">Envie du même résultat ?</span>
          <h2 style={{ marginTop: 14 }}>Votre véhicule mérite le même soin</h2>
          <div style={{ marginTop: 28, display: 'flex', justifyContent: 'center', gap: 14, flexWrap: 'wrap' }}>
            <Link href="/reserver" className="btn btn-cta">
              Voir les tarifs et réserver
              <IconArrowRight size={18} />
            </Link>
            <a href={telLink()} className="btn btn-outline">
              {CONTACT.phoneDisplay}
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
