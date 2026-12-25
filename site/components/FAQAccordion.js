'use client'

import { useState } from 'react'
import styles from './FAQAccordion.module.css'
import { IconChevronDown } from './Icons'
import { renderInline } from './InlineText'
import { fr } from '@/lib/typo'

// `as` : niveau de titre des questions (h2 si la FAQ suit directement le titre de page).
export default function FAQAccordion({ items, defaultOpenIndex = -1, as: Heading = 'h3' }) {
  const [openIndex, setOpenIndex] = useState(defaultOpenIndex)

  return (
    <div className={styles.list}>
      {items.map((item, index) => {
        const open = index === openIndex
        return (
          <div className={styles.item} key={item.question}>
            {/* La question est un vrai titre : lecteurs d'écran, Google et IA la
                relient à la réponse qui suit. */}
            <Heading className={styles.heading}>
              <button
                type="button"
                className={styles.question}
                aria-expanded={open}
                onClick={() => setOpenIndex(open ? -1 : index)}
              >
                {fr(item.question)}
                <IconChevronDown className={`${styles.chevron} ${open ? styles.chevronOpen : ''}`} />
              </button>
            </Heading>
            <div className={`${styles.answerWrap} ${open ? styles.answerWrapOpen : ''}`}>
              <div className={styles.answerInner}>
                <p className={styles.answer}>{renderInline(item.answer)}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
