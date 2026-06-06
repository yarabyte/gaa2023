import { ExpertisesPageContent } from '@/components/ExpertisesPageContent'
import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'

export default function ExpertisesPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Expertises"
        subtitle="Deep expertise across the advocacy spectrum"
      />

      <ExpertisesPageContent />

      <PageCta {...pageCtas.expertises} />
      <Footer />
    </div>
  )
}
