import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { SolutionsPageContent } from '@/components/SolutionsPageContent'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'

export default function SolutionsPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Our Solutions"
        subtitle="Comprehensive tools and services for every advocacy challenge"
      />

      <SolutionsPageContent />

      <PageCta {...pageCtas.solutions} />
      <Footer />
    </div>
  )
}
