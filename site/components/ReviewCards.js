import styles from './ReviewCards.module.css'
import { IconStar, IconGoogleG } from './Icons'
import { REVIEWS, AGGREGATE_RATING, isCutReview } from '@/lib/data/reviews'
import { CONTACT } from '@/lib/constants'

// 3 vrais avis Google (hors famille du gérant), décalés selon `offset` pour
// que deux pages n'affichent pas les mêmes, + lien vers tous les avis.
// `authors` : avis à montrer en premier, quand ils parlent du sujet de la page
// (ex. un matelas sur la page matelas).
// Uniquement des avis entiers : ceux dont on n'a que le début restent sur /avis.
const POOL = REVIEWS.filter((r) => r.text.length > 90 && !isCutReview(r) && !r.author.includes('Soldet'))

export default function ReviewCards({ offset = 0, count = 3, authors = [] }) {
  const first = authors.map((name) => REVIEWS.find((r) => r.author === name)).filter(Boolean)
  const others = POOL.filter((r) => !authors.includes(r.author))
  const picks = [...first, ...others.map((_, i) => others[(offset + i) % others.length])].slice(0, count)
  return (
    <>
      <div className={styles.grid}>
        {picks.map((r) => (
          <figure className={styles.card} key={r.author}>
            <div className={styles.stars} aria-label={`${r.rating} étoiles sur 5`}>
              {Array.from({ length: r.rating }, (_, i) => (
                <IconStar size={14} key={i} />
              ))}
            </div>
            <blockquote>{r.text}</blockquote>
            <figcaption>{r.author}</figcaption>
          </figure>
        ))}
      </div>
      <a href={CONTACT.googleMapsCidUrl} target="_blank" rel="noopener noreferrer" className={styles.link}>
        <IconGoogleG size={16} /> Lire les {AGGREGATE_RATING.reviewCount} avis sur Google
      </a>
    </>
  )
}
