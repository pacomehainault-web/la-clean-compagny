'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import styles from './PricingSelector.module.css'
import { IconArrowRight } from './Icons'
import { VEHICLE_TIERS, FORMULAS_PRICING, MOTO_PRICING, EXTERIOR_PROMO, getExactPrice, getExteriorPromoPrice, formatEuro } from '@/lib/data/pricing'

// Palier affiché par défaut : Citadine — correspond aux prix "à partir de 109 € /
// 179 €" demandés comme affichage initial de la page d'accueil.
const DEFAULT_TIER_ID = 'citadine'

// Les paliers tarifaires de la page d'accueil ne correspondent pas 1:1 aux types
// de véhicules du configurateur de devis (taxonomie historique, incluant aussi
// les gabarits professionnels). On fait correspondre chaque palier au type de
// véhicule le plus proche pour préremplir le devis correctement.
// Moto : exclusivité Espace Particulier, insérée juste avant Prestige. Ce
// sélecteur n'est utilisé que sur la page d'accueil grand public (jamais dans
// l'espace Pro), donc aucune condition d'affichage supplémentaire n'est requise.
const SELECTOR_TIERS = [
  ...VEHICLE_TIERS.slice(0, -1),
  { id: 'moto', emoji: '🏍️', label: 'Moto' },
  VEHICLE_TIERS[VEHICLE_TIERS.length - 1],
]

export default function PricingSelector() {
  const [tierId, setTierId] = useState(DEFAULT_TIER_ID)
  const isPrestige = tierId === 'prestige'
  const isMoto = tierId === 'moto'

  return (
    <div>
      <div className={styles.tabs} role="tablist" aria-label="Choisissez le gabarit de votre véhicule">
        {SELECTOR_TIERS.map((tier) => {
          const active = tier.id === tierId
          return (
            <button
              type="button"
              key={tier.id}
              role="tab"
              aria-selected={active}
              className={`${styles.tab} ${active ? styles.tabActive : ''}`}
              onClick={() => setTierId(tier.id)}
            >
              <span aria-hidden="true">{tier.emoji}</span>
              {tier.label}
            </button>
          )
        })}
      </div>

      {isMoto ? (
        <div className={styles.motoCard}>
          <div className={styles.motoImage}>
            <Image
              src="/images/moto/enzo-lustrage-moto-bmw-angers.jpg"
              alt="Enzo, gérant de La Clean Compagny, lustre une moto BMW sur pont"
              fill
              sizes="(max-width: 800px) 90vw, 360px"
            />
          </div>
          <div className={styles.motoBody}>
            <h3>{MOTO_PRICING.name}</h3>
            <div className={styles.price}>
              <span className={styles.priceFrom}>à partir de</span>
              <span className={styles.priceValue}>{MOTO_PRICING.fromPrice} €</span>
            </div>
            <p className={styles.tagline}>{MOTO_PRICING.description}</p>
            <Link href="/reserver?prestation=Moto&gabarit=moto" className="btn btn-cta btn-block">
              Demander un devis moto
              <IconArrowRight size={16} />
            </Link>
          </div>
        </div>
      ) : isPrestige ? (
        <div className={styles.prestigeNote}>
          Véhicule Prestige / Collection sélectionné : chaque prestation est établie sur devis
          après inspection, pour s&apos;adapter aux matériaux et à l&apos;état de votre véhicule.{' '}
          <Link href="/prestations#prestige">Voir notre offre Prestige &amp; Collection</Link>
        </div>
      ) : (
        <div className={styles.cards}>
          {FORMULAS_PRICING.map((formula) => {
            // Avantage réservé à cette formule : le lavage extérieur à −50 %.
            // Prix plein et prix remisé pour ce gabarit précis, recalculés à
            // chaque changement d'onglet à partir de la même grille que
            // /prestations (aucun montant en dur).
            const hasPromo = formula.id === EXTERIOR_PROMO.formulaId
            const exteriorFull = hasPromo ? getExactPrice(EXTERIOR_PROMO.serviceId, tierId) : undefined
            const exteriorPromo = hasPromo ? getExteriorPromoPrice(tierId) : undefined
            return (
              <div className={`${styles.card} ${formula.promo ? styles.cardPromo : ''}`} key={formula.id}>
                {formula.ribbonLabel && <span className={styles.ribbon}>{formula.ribbonLabel}</span>}
                {formula.promo && <span className={styles.promoBadge}>🎁 {formula.promo}</span>}
                <h3>{formula.name}</h3>
                <div className={styles.price}>
                  <span className={styles.priceFrom}>à partir de</span>
                  <span className={styles.priceValue}>{formula.prices[tierId]} €</span>
                </div>
                <p className={styles.tagline}>{formula.tagline}</p>
                {exteriorPromo !== undefined && (
                  <div className={styles.promoBox}>
                    <p className={styles.promoBoxTitle}>Votre avantage avec cette formule</p>
                    <p className={styles.promoBoxLine}>
                      Ajoutez le lavage extérieur dès <strong>{formatEuro(exteriorPromo)}</strong>{' '}
                      <s>{formatEuro(exteriorFull)}</s>
                    </p>
                    <p className={styles.promoBoxSave}>
                      Vous économisez {formatEuro(exteriorFull - exteriorPromo)} · offre réservée à la Sortie de Concession
                    </p>
                  </div>
                )}
                <Link
                  href={`/reserver?prestation=${encodeURIComponent(formula.name)}&gabarit=${tierId}`}
                  className="btn btn-cta btn-block"
                >
                  Choisir ma formule
                  <IconArrowRight size={16} />
                </Link>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}
