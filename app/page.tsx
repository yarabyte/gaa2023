'use client'

import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import { HeroSlider } from '@/components/HeroSlider'
import { AgendaSection } from '@/components/AgendaSection'
import { CtaSection } from '@/components/CtaSection'
import { ImpactSection } from '@/components/ImpactSection'
import { QuoteSection } from '@/components/QuoteSection'
import { SolutionsSection } from '@/components/SolutionsSection'

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <HeroSlider className="-mt-[7.5rem] relative z-0" />
      <SolutionsSection />
      <QuoteSection />
      <AgendaSection />
      <ImpactSection />
      <CtaSection />
      <Footer />
    </div>
  )
}
