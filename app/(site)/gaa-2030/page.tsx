import { Footer } from '@/components/Footer'
import { GAA2030PageContent } from '@/components/GAA2030PageContent'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'

export default function GAA2030Page() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Vision 2030"
        subtitle="Our vision for the future of advocacy"
      />

      <GAA2030PageContent />

      <PageCta {...pageCtas['gaa-2030']} />
      <Footer />
    </div>
  )
}
