import Link from 'next/link'
import PageHero from '@/components/PageHero'
import ContentCard from '@/components/ContentCard'
import JsonLd from '@/components/JsonLd'
import { IconArrowRight } from '@/components/Icons'
import { COMPARATIFS } from '@/lib/data/comparatifs'
import { contentImage } from '@/lib/data/articles'
import { buildMetadata } from '@/lib/seo'
import { breadcrumbSchema, itemListSchema } from '@/lib/schema'
import styles from './page.module.css'

export const metadata = buildMetadata({
  title: 'Comparatifs : bien choisir son nettoyage de voiture à Angers',
  absoluteTitle: true,
  description:
    'Station ou domicile, quelle formule, kit ou pro pour les phares, location ou professionnel pour un canapé : nos comparatifs avec les prix, pour choisir vite.',
  path: '/comparatifs',
})

export default function ComparatifsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Comparatifs', path: '/comparatifs' },
        ])}
      />
      <JsonLd data={itemListSchema(COMPARATIFS.map((c) => ({ name: c.title, path: `/comparatifs/${c.slug}` })))} />
      <PageHero
        eyebrow="Comparatifs"
        title="Bien choisir son nettoyage de voiture"
        lead="Cinq choix que tout le monde se pose avant de réserver, avec les prix, le temps passé et les cas où notre solution n'est pas la bonne."
        breadcrumb={[{ label: 'Comparatifs' }]}
      />
      <section className="section-tight">
        <div className="container">
          <div className={styles.grid}>
            {COMPARATIFS.map((c) => (
              <ContentCard
                as="h2"
                key={c.slug}
                item={{ href: `/comparatifs/${c.slug}`, title: c.title, excerpt: c.excerpt, tag: 'Comparatif', image: contentImage(c) }}
              />
            ))}
          </div>
          <div className={styles.after}>
            <p>Vous savez déjà ce qu&apos;il vous faut ?</p>
            <Link href="/tarifs" className="btn btn-outline">
              Voir tous les tarifs
            </Link>
            <Link href="/reserver" className="btn btn-cta">
              Réserver en ligne
              <IconArrowRight size={18} />
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
