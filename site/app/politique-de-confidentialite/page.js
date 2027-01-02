import PageHero from '@/components/PageHero'
import { SITE, CONTACT } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'
import styles from '../legal.module.css'

export const metadata = buildMetadata({
  title: 'Politique de confidentialité',
  description: 'Politique de confidentialité et protection des données personnelles de La Clean Compagny.',
  path: '/politique-de-confidentialite',
})

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Vos données"
        title="Politique de confidentialité"
        breadcrumb={[{ label: 'Politique de confidentialité' }]}
      />
      <section className="section">
        <div className="container">
          <div className={styles.prose}>
            <p className={styles.updated}>Dernière mise à jour : {new Date().toLocaleDateString('fr-FR', { year: 'numeric', month: 'long' })}</p>

            <h2>Responsable de traitement</h2>
            <p>
              {SITE.legalName}, représentée par {SITE.gerant}, est responsable du traitement des
              données personnelles collectées sur ce site. Vous pouvez nous contacter à{' '}
              {CONTACT.email} ou au {CONTACT.phoneDisplay}.
            </p>

            <h2>Données collectées</h2>
            <p>
              Lorsque vous utilisez notre formulaire de devis, notre formulaire de contact ou nos
              liens WhatsApp/email, nous sommes amenés à collecter les données suivantes :
            </p>
            <ul>
              <li>Nom et prénom</li>
              <li>Numéro de téléphone</li>
              <li>Adresse email</li>
              <li>Contenu de votre message et informations relatives à votre véhicule</li>
            </ul>
            <p>
              Les demandes et réservations envoyées depuis nos formulaires sont enregistrées dans
              notre base de données, hébergée par notre prestataire Supabase et réservée à notre
              équipe. Les demandes de devis en ligne, photos comprises, passent aussi par nos
              prestataires Cloudinary (photos) et EmailJS (envoi du message). Si vous préférez
              nous écrire par WhatsApp ou par email, votre message passe par votre propre
              application.
            </p>

            <h2>Finalité du traitement</h2>
            <p>
              Ces données sont utilisées exclusivement pour répondre à vos demandes de devis ou
              d&apos;information, organiser nos prestations et assurer le suivi de la relation
              client. Elles ne font l&apos;objet d&apos;aucune cession ou vente à des tiers.
            </p>

            <h2>Entreprises que nous contactons</h2>
            <p>
              Nous pouvons aussi contacter des entreprises avec leurs coordonnées professionnelles
              publiques, pour leur présenter nos services (intérêt légitime). Chaque entreprise
              peut refuser à tout moment en répondant à notre message ou en écrivant à{' '}
              {CONTACT.email}.
            </p>

            <h2>Base légale</h2>
            <p>
              Le traitement de vos données repose sur votre consentement (envoi volontaire d&apos;un
              formulaire) et sur l&apos;intérêt légitime de {SITE.legalName}{' '}à répondre à vos
              demandes commerciales.
            </p>

            <h2>Durée de conservation</h2>
            <p>
              Vos données sont conservées le temps nécessaire au traitement de votre demande et,
              le cas échéant, à la durée de la relation commerciale, augmentée des délais légaux
              de prescription applicables.
            </p>

            <h2>Cookies</h2>
            <p>
              Ce site peut utiliser des cookies de mesure d&apos;audience (statistiques de
              visite) afin de comprendre l&apos;utilisation du site et l&apos;améliorer. Ces
              cookies ne sont déposés qu&apos;après votre consentement explicite, recueilli via
              le bandeau affiché lors de votre première visite. Vous pouvez à tout moment modifier
              votre choix en réinitialisant les données de ce site dans votre navigateur.
            </p>
            <p>
              Avec ce même consentement, le site peut aussi utiliser le pixel Meta (Facebook et
              Instagram) pour mesurer les demandes et réservations issues de nos publicités sur
              ces réseaux. Sans votre accord, aucun de ces outils n&apos;est chargé.
            </p>

            <h2>Origine de votre demande et messages</h2>
            <p>
              Lorsque vous arrivez sur le site depuis une publicité, un moteur de recherche ou un
              réseau social, l&apos;origine de la visite (nom de la campagne, site d&apos;origine)
              est gardée 30 jours dans votre navigateur et jointe à votre demande uniquement si
              vous remplissez un formulaire, pour savoir quel canal nous a fait connaître. Nous
              pouvons vous envoyer par SMS une confirmation de votre demande et un rappel la
              veille de votre rendez-vous. Les relances, demandes d&apos;avis et rappels
              d&apos;entretien ne sont envoyés que si vous avez coché la case prévue à cet effet ;
              vous pouvez vous désinscrire à tout moment en répondant STOP. Les SMS sont envoyés
              par notre prestataire Brevo.
            </p>

            <h2>Vos droits</h2>
            <p>
              Conformément au Règlement Général sur la Protection des Données (RGPD) et à la loi
              Informatique et Libertés, vous disposez d&apos;un droit d&apos;accès, de
              rectification, d&apos;effacement, de limitation, d&apos;opposition et de portabilité
              de vos données. Pour exercer ces droits, contactez-nous à {CONTACT.email}.
            </p>
            <p>
              Vous disposez également du droit d&apos;introduire une réclamation auprès de la
              Commission Nationale de l&apos;Informatique et des Libertés (CNIL) —{' '}
              <a href="https://www.cnil.fr" target="_blank" rel="noopener noreferrer">
                www.cnil.fr
              </a>
              .
            </p>

            <h2>Sécurité</h2>
            <p>
              Nous mettons en œuvre les mesures raisonnables nécessaires pour préserver la
              sécurité et la confidentialité de vos données et empêcher tout accès non autorisé.
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
