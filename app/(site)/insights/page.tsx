import { Footer } from '@/components/Footer'
import { InsightsPageContent } from '@/components/InsightsPageContent'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'

export default function InsightsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Insights"
        subtitle="Stay informed with our latest thoughts on advocacy and impact"
      />

      <InsightsPageContent />

      <PageCta {...pageCtas.insights} />
      <Footer />
    </div>
  )
}
