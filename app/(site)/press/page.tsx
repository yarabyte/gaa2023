import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'
import { SectionContainer } from '@/components/SectionContainer'

export default function PressPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Press"
        subtitle="News, announcements, and media inquiries"
      />

      <SectionContainer>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-ink/80 leading-relaxed">
            Press releases and contact information for media will be available here soon.
          </p>
        </div>
      </SectionContainer>

      <PageCta {...pageCtas.press} />
      <Footer />
    </div>
  )
}
