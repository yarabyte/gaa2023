import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'
import { SectionContainer } from '@/components/SectionContainer'

export default function MediaPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Media"
        subtitle="Videos, photos, and resources for journalists and partners"
      />

      <SectionContainer>
        <div className="max-w-3xl mx-auto text-center">
          <p className="text-ink/80 leading-relaxed">
            Media assets and coverage will be published here soon.
          </p>
        </div>
      </SectionContainer>

      <PageCta {...pageCtas.media} />
      <Footer />
    </div>
  )
}
