import ReviewsCarousel from '@/components/ReviewsCarousel'
import PageHero from '@/components/PageHero'
import { IconGoogleG } from '@/components/Icons'
import { REVIEWS, AGGREGATE_RATING } from '@/lib/data/reviews'
import { CONTACT } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: `Avis La Clean Compagny : ${AGGREGATE_RATING.reviewCount} avis Google, ${AGGREGATE_RATING.ratingValue}/5`,
  absoluteTitle: true,
  description: `Les avis des clients de La Clean Compagny à Angers : ${AGGREGATE_RATING.reviewCount} avis Google, note de ${AGGREGATE_RATING.ratingValue}/5. Nettoyage intérieur, lustrage, canapé, matelas : ce qu'ils en disent.`,
  path: '/avis',
})

export default function AvisPage() {
  return (
    <>
      <PageHero
        eyebrow="Avis clients"
        title="Avis des clients de La Clean Compagny"
        lead={`${AGGREGATE_RATING.reviewCount} avis sur Google, note de ${AGGREGATE_RATING.ratingValue}/5. Voici les plus détaillés, avec les mots de nos clients.`}
        breadcrumb={[{ label: 'Avis' }]}
      />
      <section className="section">
        <div className="container">
          <ReviewsCarousel reviews={REVIEWS} />

          <div style={{ marginTop: 48, textAlign: 'center' }}>
            <p className="lead">Vous avez fait appel à nos services&nbsp;?</p>
            <a
              href={CONTACT.googleReviewUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-cta"
              style={{ marginTop: 20, display: 'inline-flex' }}
            >
              <IconGoogleG size={18} />
              Laisser un avis Google
            </a>
          </div>
        </div>
      </section>
    </>
  )
}
