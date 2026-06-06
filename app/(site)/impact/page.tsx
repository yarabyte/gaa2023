import { Footer } from '@/components/Footer'
import { PageCta } from '@/components/PageCta'
import { pageCtas } from '@/lib/page-ctas'
import { Header } from '@/components/Header'
import { PageHero } from '@/components/PageHero'
import { SectionContainer } from '@/components/SectionContainer'
import { impactMetrics } from '@/lib/data'
import { AnimatedCounter } from '@/components/AnimatedCounter'

export default function ImpactPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <PageHero
        title="Our Impact"
        subtitle="Measurable change created by organizations we support"
      />
      
      <SectionContainer dark>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center mb-8 md:mb-12 text-cream text-balance">By the Numbers</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6 max-w-4xl mx-auto">
          {impactMetrics.map((metric, index) => (
            <div key={index} className="rounded-3xl border border-cream/10 bg-cream/[0.04] p-5 sm:p-7 text-center">
              <div className="font-heading text-4xl sm:text-5xl font-bold mb-2 text-gold tabular-nums">
                <AnimatedCounter
                  value={metric.value}
                  prefix={metric.prefix}
                  suffix={metric.suffix}
                />
              </div>
              <p className="text-cream/70 text-sm">{metric.label}</p>
            </div>
          ))}
        </div>
      </SectionContainer>

      <SectionContainer>
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-10 text-center text-balance">Real Stories, Real Results</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[1, 2, 3].map((i) => (
            <div key={i} className="group flex flex-col rounded-3xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_40px_rgba(11,18,13,0.08)]">
              <span className="inline-flex items-center rounded-full bg-forest/10 px-3 py-1 text-xs font-semibold text-forest w-fit mb-4">
                Case Study {i}
              </span>
              <p className="text-ink/80 text-sm mb-6 flex-1">
                How our approach helped an organization achieve breakthrough results in policy advocacy and community engagement.
              </p>
              <button className="inline-flex items-center gap-2 self-start rounded-full border border-line px-5 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-cream transition-colors">
                Read Full Case Study
              </button>
            </div>
          ))}
        </div>
      </SectionContainer>

      <PageCta {...pageCtas.impact} />
      <Footer />
    </div>
  )
}
