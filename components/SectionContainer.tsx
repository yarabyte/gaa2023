'use client'

import { ReactNode } from 'react'

interface SectionContainerProps {
  children: ReactNode
  className?: string
  dark?: boolean
  tone?: 'cream' | 'white' | 'sand' | 'dark'
}

const toneClasses: Record<string, string> = {
  cream: 'bg-cream text-ink',
  white: 'bg-white text-ink',
  sand: 'bg-sand text-ink',
  dark: 'bg-ink text-cream',
}

export function SectionContainer({
  children,
  className = '',
  dark = false,
  tone,
}: SectionContainerProps) {
  const resolvedTone = tone ?? (dark ? 'dark' : 'cream')
  return (
    <section className={`py-20 md:py-28 px-4 sm:px-6 lg:px-8 ${toneClasses[resolvedTone]} ${className}`}>
      <div className="max-w-7xl mx-auto">{children}</div>
    </section>
  )
}
