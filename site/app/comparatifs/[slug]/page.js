import { notFound } from 'next/navigation'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import ContentBlocks, { TableOfContents } from '@/components/ContentBlocks'
import FAQAccordion from '@/components/FAQAccordion'
import ClusterLinks from '@/components/ClusterLinks'
import LeadForm from '@/components/LeadForm'
import ReviewCards from '@/components/ReviewCards'
import JsonLd from '@/components/JsonLd'
import { IconArrowRight } from '@/components/Icons'
import { COMPARATIFS, getComparatif } from '@/lib/data/comparatifs'
import { contentImage } from '@/lib/data/articles'
import { getClusterOfComparatif } from '@/lib/data/clusters'
import { getServicePage } from '@/lib/data/servicePages'
import { CONTACT, SITE, telLink } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'
import { fr } from '@/lib/typo'
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import layout from '../../prestations/[service]/page.module.css'
import styles from '../page.module.css'

// Des liens vers des articles programmés s'activent le jour de leur sortie.
export const revalidate = 3600
export const dynamicParams = false

export function generateStaticParams() {
  return COMPARATIFS.map((c) => ({ slug: c.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const comparatif = getComparatif(slug)
  if (!comparatif) return {}
  const image = contentImage(comparatif)
  return buildMetadata({
    title: comparatif.metaTitle,
    absoluteTitle: true,
    description: comparatif.metaDescription,
    path: `/comparatifs/${comparatif.slug}`,
    image: image?.src,
    imageAlt: image?.alt,
    article: { publishedTime: comparatif.date, modifiedTime: comparatif.updatedDate, authors: [SITE.gerant] },
  })
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

export default async function ComparatifPage({ params }) {
  const { slug } = await params
  const comparatif = getComparatif(slug)
  if (!comparatif) notFound()

  const path = `/comparatifs/${comparatif.slug}`
  const cluster = getClusterOfComparatif(comparatif.slug)
  const related = comparatif.relatedServices.map(getServicePage).filter(Boolean)
  const index = COMPARATIFS.indexOf(comparatif)

  return (
    <>
      <JsonLd data={articleSchema(comparatif, { path, image: contentImage(comparatif), section: cluster?.title, about: cluster?.about })} />
      <JsonLd data={faqPageSchema(comparatif.faq)} />
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Comparatifs', path: '/comparatifs' },
          { name: comparatif.name, path },
        ])}
      />

      <PageHero
        eyebrow="Comparatif"
        title={comparatif.title}
        lead={comparatif.directAnswer}
        breadcrumb={[{ label: 'Comparatifs', href: '/comparatifs' }]}
        long
      />

      <section className="section-tight section-alt">
        <div className="container">
          <div className={styles.verdict}>
            <h2 className={styles.verdictTitle}>Le verdict selon votre cas</h2>
            <dl className={styles.verdictList}>
              {comparatif.verdict.map((v) => (
                <div className={styles.verdictRow} key={v.profile}>
                  <dt>{fr(v.profile)}</dt>
                  <dd>{fr(v.choice)}</dd>
                </div>
              ))}
            </dl>
            <p className={styles.byline}>
              Rédigé par <Link href="/notre-histoire">{SITE.gerant}</Link>, gérant de {SITE.name}. Mis à jour le{' '}
              {formatDate(comparatif.updatedDate)}.
            </p>
          </div>
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className={layout.layout}>
            <article className={layout.prose}>
              <TableOfContents blocks={comparatif.content} />
              <ContentBlocks blocks={comparatif.content} />
            </article>

            <aside className={layout.sidebar}>
              <div className={layout.sidebarCard}>
                <span className={layout.sidebarTitle}>Votre prix, tout de suite</span>
                <Link href="/reserver" className="btn btn-cta btn-block">
                  Réserver en ligne
                  <IconArrowRight size={18} />
                </Link>
                <a href={telLink()} className="btn btn-outline btn-block">
                  {CONTACT.phoneDisplay}
                </a>
              </div>
              <div className={layout.sidebarCard}>
                <span className={layout.sidebarTitle}>Les prestations citées</span>
                <div className={layout.sidebarLinks}>
                  {related.map((r) => (
                    <Link href={`/prestations/${r.slug}`} key={r.slug}>
                      {r.name}
                      <span>{r.priceLine}</span>
                    </Link>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      <section className="section-tight section-alt">
        <div className="container" style={{ maxWidth: 860 }}>
          <div className={layout.sectionHead}>
            <h2>Questions fréquentes</h2>
          </div>
          <FAQAccordion items={comparatif.faq} />
        </div>
      </section>

      <section className="section-tight">
        <div className="container">
          <div className={layout.sectionHead}>
            <h2>Ce qu&apos;en disent nos clients</h2>
          </div>
          <ReviewCards offset={4 + index * 3} />
        </div>
      </section>

      {cluster && (
        <section className="section-tight section-alt">
          <div className="container" style={{ maxWidth: 1000 }}>
            <ClusterLinks cluster={cluster} current={path} />
          </div>
        </section>
      )}

      <section className="section-tight">
        <div className={`container ${layout.finalGrid}`}>
          <div className={layout.finalText}>
            <h2>Toujours un doute&nbsp;? Demandez-nous</h2>
            <p className="lead" style={{ marginTop: 14 }}>
              Laissez votre numéro&nbsp;: nous vous disons franchement quelle solution convient, et à quel prix, sous 24h ouvrées.
            </p>
          </div>
          <div className={layout.finalForm}>
            <LeadForm
              variant="dark"
              source={`comparatif-${comparatif.slug}`}
              title="Être rappelé"
              defaultService={comparatif.textile ? 'Canapé, matelas, tapis' : undefined}
              withVehicle={!comparatif.textile}
            />
          </div>
        </div>
      </section>
    </>
  )
}
