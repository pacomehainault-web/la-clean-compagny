import styles from './PricingMatrixTable.module.css'
import { VEHICLE_TIERS, PRICED_TIER_IDS, EXTERIOR_PROMO, EXTERIOR_PROMO_FROM } from '@/lib/data/pricing'

const PRICED_TIERS = VEHICLE_TIERS.filter((t) => PRICED_TIER_IDS.includes(t.id))
const TIER_LABEL = Object.fromEntries(VEHICLE_TIERS.map((t) => [t.id, t.label]))

export default function PricingMatrixTable({ services }) {
  return (
    <div className={styles.wrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th className={styles.serviceHeader}>Prestations</th>
            {PRICED_TIERS.map((tier) => (
              <th key={tier.id}>
                <span aria-hidden="true">{tier.emoji}</span>
                <span className={styles.tierLabel}>{tier.label}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {services.map((s) => (
            <tr key={s.id}>
              <td className={styles.serviceCell}>
                <div className={styles.serviceName}>{s.name}</div>
                {s.tagline && <div className={styles.serviceTagline}>{s.tagline}</div>}
                {s.includes && <div className={styles.serviceIncludes}>{s.includes.join(' · ')}</div>}
                {s.promo && <span className={styles.servicePromo}>🎁 {s.promo}</span>}
                {s.id === EXTERIOR_PROMO.formulaId && (
                  <div className={styles.serviceTagline}>
                    Votre avantage : le lavage extérieur {EXTERIOR_PROMO_FROM}, uniquement avec cette formule.
                  </div>
                )}
              </td>
              {PRICED_TIER_IDS.map((tierId) => (
                <td key={tierId} className={styles.priceCell} data-label={TIER_LABEL[tierId]}>
                  <span className={styles.priceCellFrom}>dès</span> {s.prices[tierId]} €
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
