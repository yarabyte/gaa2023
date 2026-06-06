import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'
import { SectionContainer } from '@/components/SectionContainer'
import { articles } from '@/lib/data'
import Link from 'next/link'

interface InsightDetailPageProps {
  params: Promise<{
    slug: string
  }>
}

export default async function InsightDetailPage({ params }: InsightDetailPageProps) {
  const { slug } = await params
  const article = articles.find((a) => a.slug === slug)

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <PageHero title="Article Not Found" subtitle="Sorry, we couldn't find that article" />
        <SectionContainer>
          <div className="text-center">
            <p className="text-ink/80 mb-4">The article you're looking for doesn't exist.</p>
            <Link href="/insights" className="inline-flex items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-semibold text-cream hover:bg-forest-soft transition-colors">
              Back to Insights
            </Link>
          </div>
        </SectionContainer>
        <PageCta {...pageCtas.insights} />
        <Footer />
      </div>
    )
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero title={article.title} subtitle={article.excerpt} />
      
      <SectionContainer>
        <div className="max-w-3xl mx-auto">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-muted mb-8 pb-8 border-b border-line">
            <span>{new Date(article.date).toLocaleDateString()}</span>
            <span>•</span>
            <span className="text-gold font-semibold">{article.category}</span>
          </div>

          <div className="max-w-none">
            <p className="text-base md:text-lg text-ink/80 leading-relaxed whitespace-pre-wrap">{article.content}</p>
          </div>

          <div className="mt-12 pt-8 border-t border-line">
            <Link
              href="/insights"
              className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm font-semibold text-ink hover:bg-ink hover:text-cream transition-colors"
            >
              ← Back to Insights
            </Link>
          </div>
        </div>
      </SectionContainer>

      <PageCta {...pageCtas['insights-article']} />
      <Footer />
    </div>
  )
}
