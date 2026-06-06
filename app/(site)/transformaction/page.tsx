import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { TransformActionPhases } from '@/components/TransformActionPhases'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'
import { SectionContainer } from '@/components/SectionContainer'

export default function TransformActionPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="TransformAction™"
        subtitle="Our proprietary methodology for lasting change"
      />

      <SectionContainer>
        <div className="max-w-3xl mx-auto">
          <span className="eyebrow text-gold">Methodology</span>
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 mb-6 text-balance">
            A Revolutionary Approach
          </h2>
          <p className="text-ink/80 leading-relaxed">
            TransformAction™ is our proprietary framework that combines research, strategy,
            implementation, and measurement into a cohesive advocacy approach. Unlike traditional
            methods, TransformAction™ focuses on creating systems-level change that benefits all
            stakeholders.
          </p>
        </div>
      </SectionContainer>

      <TransformActionPhases />

      <SectionContainer>
        <div className="max-w-3xl mx-auto">
          <p className="text-ink/80 leading-relaxed">
            TransformAction™ has helped hundreds of organizations achieve breakthrough results in
            policy change, corporate accountability, and community mobilization.
          </p>
        </div>
      </SectionContainer>

      <PageCta {...pageCtas.transformaction} />
      <Footer />
    </div>
  )
}
