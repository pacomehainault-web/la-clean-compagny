import Image from 'next/image'
import Link from 'next/link'
import styles from './ContentCard.module.css'
import { fr } from '@/lib/typo'

// Carte d'un article ou d'un comparatif. `compact` : photo à gauche, sans
// résumé (bloc « Dans le même dossier »). `as` : niveau de titre.
export default function ContentCard({ item, compact = false, as: Heading = 'h3' }) {
  return (
    <Link href={item.href} className={`${styles.card} ${compact ? styles.compact : ''}`}>
      {item.image && (
        <span className={styles.media}>
          <Image
            src={item.image.src}
            alt={item.image.alt}
            fill
            sizes={compact ? '112px' : '(max-width: 700px) 92vw, (max-width: 1000px) 46vw, 380px'}
          />
        </span>
      )}
      <span className={styles.body}>
        <span className={styles.tag}>{item.tag}</span>
        <Heading className={styles.title}>{fr(item.title)}</Heading>
        {!compact && <span className={styles.excerpt}>{fr(item.excerpt)}</span>}
      </span>
    </Link>
  )
}
