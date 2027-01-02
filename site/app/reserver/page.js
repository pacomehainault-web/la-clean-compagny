import { Suspense } from 'react'
import PageHero from '@/components/PageHero'
import BookingWizard from '@/components/BookingWizard'
import { buildMetadata } from '@/lib/seo'

export const metadata = buildMetadata({
  title: 'Réserver un nettoyage de voiture à domicile à Angers',
  absoluteTitle: true,
  description:
    'Choisissez votre prestation et votre créneau : nous venons chez vous ou au travail, à Angers et dans ses alentours. Confirmation immédiate.',
  path: '/reserver',
})

export default function ReserverPage() {
  return (
    <>
      <PageHero
        eyebrow="Réservation en ligne"
        title="Réservez votre nettoyage en quelques clics"
        lead="Prestation, créneau, adresse : c'est confirmé tout de suite, et vous suivez notre arrivée en direct le jour J."
        breadcrumb={[{ label: 'Réserver' }]}
      />
      <section className="section-tight">
        <div className="container">
          <Suspense fallback={null}>
            <BookingWizard />
          </Suspense>
        </div>
      </section>
    </>
  )
}
