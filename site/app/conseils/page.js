import Link from 'next/link'
import PageHero from '@/components/PageHero'
import ContentCard from '@/components/ContentCard'
import JsonLd from '@/components/JsonLd'
import { IconArrowRight } from '@/components/Icons'
import { CLUSTERS } from '@/lib/data/clusters'
import { clusterItems } from '@/lib/clusterContent'
import { buildMetadata } from '@/lib/seo'
import { breadcrumbSchema } from '@/lib/schema'
import styles from './page.module.css'

// Un article programmé apparaît ici tout seul le jour de sa sortie.
export const revalidate = 3600

export const metadata = buildMetadata({
  title: 'Conseils pour nettoyer et entretenir sa voiture soi-même',
  absoluteTitle: true,
  description:
    "Taches, odeurs, micro-rayures, prix, canapé : les réponses de La Clean Compagny, classées par dossier. Ce qui se fait soi-même, et quand appeler un pro à Angers.",
  path: '/conseils',
})

export default function ConseilsPage() {
  return (
    <>
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Conseils', path: '/conseils' },
        ])}
      />
      <PageHero
        eyebrow="Conseils"
        title="Nettoyer et entretenir sa voiture : nos conseils par dossier"
        lead="Ce que vous pouvez faire vous-même, ce qui demande une machine, et combien ça coûte. Chaque dossier part d'un problème précis."
        breadcrumb={[{ label: 'Conseils' }]}
      />

      <nav className={`container ${styles.index}`} aria-label="Dossiers">
        {CLUSTERS.map((c) => (
          <a href={`#${c.id}`} key={c.id}>
            {c.title}
          </a>
        ))}
      </nav>

      {CLUSTERS.map((cluster, i) => (
        <section className={`section-tight ${styles.cluster} ${i % 2 ? 'section-alt' : ''}`} id={cluster.id} key={cluster.id}>
          <div className="container">
            <div className={styles.head}>
              <div>
                <h2>{cluster.title}</h2>
                <p>{cluster.intro}</p>
              </div>
              <Link href={cluster.pillar.href} className={styles.pillar}>
                {cluster.pillar.label}
                <IconArrowRight size={18} />
              </Link>
            </div>
            <div className={styles.grid}>
              {clusterItems(cluster).map((item) => (
                <ContentCard item={item} key={item.href} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  )
}
