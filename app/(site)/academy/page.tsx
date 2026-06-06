import { AcademyPageContent } from '@/components/AcademyPageContent'
import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'

export default function AcademyPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Academy"
        subtitle="Learn the skills you need to advocate effectively"
      />

      <AcademyPageContent />

      <PageCta {...pageCtas.academy} />
      <Footer />
    </div>
  )
}
