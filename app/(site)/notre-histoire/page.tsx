import { Footer } from '@/components/Footer'
import { NotreHistoirePageContent } from '@/components/NotreHistoirePageContent'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'

export default function NotreHistoirePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Notre Histoire"
        subtitle="Understanding our journey and mission"
      />

      <NotreHistoirePageContent />

      <PageCta {...pageCtas['notre-histoire']} />
      <Footer />
    </div>
  )
}
