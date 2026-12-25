import Link from 'next/link'
import ContentCard from './ContentCard'
import { IconArrowRight } from './Icons'
import { clusterItems } from '@/lib/clusterContent'
import { fr } from '@/lib/typo'
import styles from './ClusterLinks.module.css'

// Maillage d'une grappe : lien vers la page pilier, puis les autres contenus du
// même sujet. Affiché au bas des articles, des comparatifs et des piliers.
export default function ClusterLinks({ cluster, current, title, max = 6 }) {
  const items = clusterItems(cluster, { exclude: current }).slice(0, max)
  if (!cluster || items.length === 0) return null
  const isPillar = current === cluster.pillar.href
  return (
    <div className={styles.block}>
      <h2 className={styles.title}>{fr(title || `Dans le même dossier : ${cluster.title.toLowerCase()}`)}</h2>
      {!isPillar && (
        <Link href={cluster.pillar.href} className={styles.pillar}>
          {cluster.pillar.label}
          <IconArrowRight size={18} />
        </Link>
      )}
      <div className={styles.grid}>
        {items.map((item) => (
          <ContentCard item={item} compact key={item.href} />
        ))}
      </div>
    </div>
  )
}
