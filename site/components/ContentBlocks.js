import Image from 'next/image'
import styles from './ContentBlocks.module.css'
import { renderInline } from './InlineText'
import { dropUnpublishedLinks } from '@/lib/data/articles'
import { getPair } from '@/lib/data/beforeAfter'
import { fr } from '@/lib/typo'

// Ancre stable dérivée du texte du H2 — utilisée à la fois par ContentBlocks
// (id réel posé sur le <h2>) et par TableOfContents (lien #ancre), pour que
// les deux ne puissent jamais diverger même si le texte change.
export function headingId(text) {
  return text
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '')
}

// Rendu du contenu long (articles, pages prestations, comparatifs) à partir d'une
// liste de blocs typés : h2, h3, p, ul, ol (étapes), table, pair (avant/après),
// img et note. Les liens et le gras s'écrivent dans le texte (cf. InlineText).
// Un lien vers un article pas encore publié est rendu en texte simple : il
// devient cliquable tout seul le jour de la sortie.
const inline = (text) => renderInline(dropUnpublishedLinks(text))

export default function ContentBlocks({ blocks }) {
  return (
    <>
      {blocks.map((block, index) => {
        switch (block.type) {
          case 'h2':
            return (
              <h2 key={index} id={headingId(block.text)}>
                {fr(block.text)}
              </h2>
            )
          case 'p':
            return <p key={index}>{inline(block.text)}</p>
          case 'ul':
            return (
              <ul key={index} className={styles.list}>
                {block.items.map((item, i) => (
                  <li key={i}>{inline(item)}</li>
                ))}
              </ul>
            )
          case 'table':
            return (
              // À partir de 4 colonnes, chaque ligne devient une petite fiche sur
              // téléphone (libellés repris des en-têtes) : rien à faire défiler.
              <div className={`${styles.tableWrap} ${block.headers.length > 3 ? styles.stack : ''}`} key={index}>
                <table className={styles.table}>
                  <thead>
                    <tr>
                      {block.headers.map((h, i) => (
                        <th key={i} scope="col">
                          {fr(h)}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {block.rows.map((row, r) => (
                      <tr key={r}>
                        {row.map((cell, c) =>
                          c === 0 ? (
                            <th key={c} scope="row">
                              {inline(cell)}
                            </th>
                          ) : (
                            <td key={c} data-label={fr(block.headers[c])}>
                              {inline(cell)}
                            </td>
                          )
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )
          case 'h3':
            return <h3 key={index}>{fr(block.text)}</h3>
          case 'ol':
            return (
              <ol key={index} className={`${styles.list} ${styles.steps}`}>
                {block.items.map((item, i) => (
                  <li key={i}>{inline(item)}</li>
                ))}
              </ol>
            )
          case 'note':
            return (
              <p key={index} className={styles.note}>
                {inline(block.text)}
              </p>
            )
          case 'pair':
            return <BeforeAfterFigure key={index} pair={block.id ? getPair(block.id) : block} caption={block.caption} />
          case 'img':
            return (
              <figure key={index} className={styles.figure}>
                <div className={styles.figureImage}>
                  <Image src={block.src} alt={block.alt} fill sizes="(max-width: 760px) 92vw, 720px" />
                </div>
                {block.caption && <figcaption>{fr(block.caption)}</figcaption>}
              </figure>
            )
          default:
            return null
        }
      })}
    </>
  )
}

// Avant et après côte à côte, avec une vraie légende : c'est elle (avec l'alt et le
// nom du fichier) qui dit à Google ce que montre la photo.
export function BeforeAfterFigure({ pair, caption }) {
  if (!pair) return null
  return (
    <figure className={styles.figure}>
      <div className={styles.figurePair}>
        <div className={styles.figureHalf}>
          <Image src={pair.before} alt={`${pair.alt} — avant`} fill sizes="(max-width: 760px) 46vw, 360px" />
          <span className={styles.figureTag}>Avant</span>
        </div>
        <div className={styles.figureHalf}>
          <Image src={pair.after} alt={`${pair.alt} — après`} fill sizes="(max-width: 760px) 46vw, 360px" />
          <span className={`${styles.figureTag} ${styles.figureTagAfter}`}>Après</span>
        </div>
      </div>
      <figcaption>{fr(caption || pair.caption)}</figcaption>
    </figure>
  )
}

// Sommaire généré à partir des blocs h2 (ids déjà posés par ContentBlocks ci-dessus).
export function TableOfContents({ blocks }) {
  const headings = blocks.filter((b) => b.type === 'h2')
  if (headings.length < 2) return null

  return (
    <nav className={styles.toc} aria-label="Sommaire">
      <span className={styles.tocTitle}>Sommaire</span>
      <ol>
        {headings.map((h) => (
          <li key={h.text}>
            <a href={`#${headingId(h.text)}`}>{fr(h.text)}</a>
          </li>
        ))}
      </ol>
    </nav>
  )
}
