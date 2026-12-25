import Link from 'next/link'
import styles from './PageHero.module.css'
import { fr } from '@/lib/typo'

// `long` : titre plus petit, pour les pages dont le titre est une question entière
// (articles, comparatifs) : la réponse reste visible sans faire défiler.
export default function PageHero({ eyebrow, title, lead, breadcrumb, long = false }) {
  return (
    <section className={`${styles.hero} ${long ? styles.long : ''}`}>
      <div className="container">
        {breadcrumb && (
          <div className={styles.breadcrumb}>
            <Link href="/">Accueil</Link>
            {breadcrumb.map((item) => (
              <span key={item.label}>
                {' '}
                / {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
              </span>
            ))}
          </div>
        )}
        {eyebrow && <span className="eyebrow">{eyebrow}</span>}
        <h1>{fr(title)}</h1>
        {lead && <p className={`lead ${styles.lead}`}>{fr(lead)}</p>}
      </div>
    </section>
  )
}
