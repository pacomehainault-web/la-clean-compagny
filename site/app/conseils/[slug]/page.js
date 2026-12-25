import { notFound } from 'next/navigation'
import Link from 'next/link'
import PageHero from '@/components/PageHero'
import ContentBlocks, { TableOfContents } from '@/components/ContentBlocks'
import ClusterLinks from '@/components/ClusterLinks'
import JsonLd from '@/components/JsonLd'
import { IconArrowRight } from '@/components/Icons'
import { getArticle, getPublishedArticles, contentImage } from '@/lib/data/articles'
import { isPublished } from '@/lib/published'
import { getClusterOfArticle } from '@/lib/data/clusters'
import { CONTACT, SITE } from '@/lib/constants'
import { buildMetadata } from '@/lib/seo'
import { fr } from '@/lib/typo'
import { articleSchema, breadcrumbSchema, faqPageSchema } from '@/lib/schema'
import styles from './page.module.css'

// Un article programmé (voir lib/published.js) n'est relié nulle part avant sa
// date. Si quelqu'un tombe quand même sur son adresse, il voit une page « à
// paraître », non indexée, et PAS un 404 : Next.js garde le 404 en mémoire, et la
// page régénérée après la sortie restait marquée « noindex » pendant une heure.
export const revalidate = 3600

export function generateStaticParams() {
  return getPublishedArticles().map((a) => ({ slug: a.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) return {}
  const image = contentImage(article)

  return buildMetadata({
    title: article.metaTitle || article.title,
    absoluteTitle: true,
    description: article.metaDescription,
    path: `/conseils/${article.slug}`,
    noIndex: !isPublished(article),
    image: image?.src,
    imageAlt: image?.alt,
    article: { publishedTime: article.date, modifiedTime: article.updatedDate || article.date, authors: [SITE.gerant] },
  })
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', { day: 'numeric', month: 'long', year: 'numeric' })
}

function ComingSoon({ article, cluster }) {
  return (
    <>
      <PageHero
        eyebrow="À paraître"
        title={article.title}
        lead={`Cet article sort le ${formatDate(article.date)}. En attendant, voici ce qui est déjà en ligne sur le sujet.`}
        breadcrumb={[{ label: 'Conseils', href: '/conseils' }]}
        long
      />
      <section className="section-tight">
        <div className="container" style={{ maxWidth: 1000 }}>
          <ClusterLinks cluster={cluster} />
        </div>
      </section>
    </>
  )
}

export default async function ArticlePage({ params }) {
  const { slug } = await params
  const article = getArticle(slug)
  if (!article) notFound()

  const cluster = getClusterOfArticle(article.slug)
  if (!isPublished(article)) return <ComingSoon article={article} cluster={cluster} />

  const isUpdated = article.updatedDate && article.updatedDate !== article.date

  return (
    <>
      <JsonLd data={articleSchema(article, { path: `/conseils/${article.slug}`, image: contentImage(article), section: cluster?.title, about: cluster?.about })} />
      {article.quickAnswers?.length > 0 && <JsonLd data={faqPageSchema(article.quickAnswers)} />}
      <JsonLd
        data={breadcrumbSchema([
          { name: 'Accueil', path: '/' },
          { name: 'Conseils', path: '/conseils' },
          { name: article.title, path: `/conseils/${article.slug}` },
        ])}
      />

      <PageHero
        eyebrow={cluster?.title || 'Conseils'}
        title={article.title}
        breadcrumb={[{ label: 'Conseils', href: '/conseils' }]}
        long
      />

      <section className="section-tight">
        <div className="container">
          <article className={styles.article}>
            <div className={styles.meta}>
              <span>
                Par <Link href="/notre-histoire">{SITE.gerant}</Link>
              </span>
              <span>
                {isUpdated ? `Mis à jour le ${formatDate(article.updatedDate)}` : `Publié le ${formatDate(article.date)}`}
              </span>
              <span>{article.readTime} de lecture</span>
            </div>

            <div className={styles.prose}>
              {article.quickAnswers?.length > 0 && (
                <div className={styles.quickAnswers}>
                  <span className={styles.quickLabel}>La réponse rapide</span>
                  {article.quickAnswers.map((qa) => (
                    <div key={qa.question} className={styles.quickItem}>
                      <h2 className={styles.quickQuestion}>{fr(qa.question)}</h2>
                      <p>{fr(qa.answer)}</p>
                    </div>
                  ))}
                </div>
              )}
              <TableOfContents blocks={article.content} />
              <ContentBlocks blocks={article.content} />
            </div>

            <div className={styles.footer}>
              <p className={styles.footerTitle}>Vous préférez que ce soit fait pour vous ?</p>
              <p className={styles.footerText}>
                {SITE.name} vient chez vous, à {CONTACT.city} et jusqu&apos;à {CONTACT.radiusKm}&nbsp;km, sans frais de
                déplacement. Vous voyez le prix avant de réserver.
              </p>
              <div className={styles.footerCtas}>
                <Link href="/reserver" className="btn btn-cta">
                  Réserver en ligne
                  <IconArrowRight size={18} />
                </Link>
                <Link href="/tarifs" className="btn btn-outline">
                  Voir tous les tarifs
                </Link>
              </div>
            </div>
          </article>
        </div>
      </section>

      {cluster && (
        <section className="section-tight section-alt">
          <div className="container" style={{ maxWidth: 1000 }}>
            <ClusterLinks cluster={cluster} current={`/conseils/${article.slug}`} />
          </div>
        </section>
      )}
    </>
  )
}
