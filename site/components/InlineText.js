import Link from 'next/link'
import styles from './ContentBlocks.module.css'
import { fr } from '@/lib/typo'

// Deux syntaxes Markdown minimales, directement dans le texte : les liens
// internes `[ancre descriptive](/chemin)` et le gras `**texte**`, qui peut
// contenir un lien. Partagé entre les articles / pages prestations
// (ContentBlocks) et les réponses de FAQ (FAQAccordion), sans dépendance aux
// données : utilisable côté navigateur.
export function renderInline(text) {
  if (typeof text !== 'string') return text
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/)
    if (bold) return <strong key={i}>{renderInline(bold[1])}</strong>

    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/)
    if (link) {
      const [, label, href] = link
      return href.startsWith('/') ? (
        <Link href={href} className={styles.inlineLink} key={i}>
          {fr(label)}
        </Link>
      ) : (
        <a href={href} target="_blank" rel="noopener noreferrer" className={styles.inlineLink} key={i}>
          {fr(label)}
        </a>
      )
    }
    return part ? fr(part) : null
  })
}
