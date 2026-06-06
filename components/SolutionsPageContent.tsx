'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  IconArrowRight,
  IconCircleCheck,
  IconSparkles,
} from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { solutions } from '@/lib/data'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

const deliveryPoints = [
  'Expert-led delivery by advocacy practitioners',
  'Tailored to your sector, geography, and goals',
  'Powered by our TransformAction™ methodology',
]

export function SolutionsPageContent() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl">
          <StaggerGroup>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <motion.div variants={fadeUp} className="lg:col-span-7">
                <span className="eyebrow text-gold">What we offer</span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 text-ink leading-[1.05] text-balance">
                  End-to-end solutions for{' '}
                  <span className="text-forest">every advocacy challenge</span>
                </h2>
              </motion.div>
              <motion.div variants={fadeUp} className="lg:col-span-5 lg:pb-1">
                <p className="text-muted leading-relaxed text-pretty">
                  From strategy to execution and measurement — we partner with organizations
                  to design advocacy that creates lasting, measurable change.
                </p>
              </motion.div>
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sand py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-forest/[0.04] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-gold/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <StaggerGroup>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
              {solutions.map((solution, index) => {
                const Icon = solution.icon

                return (
                  <motion.article
                    key={solution.id}
                    variants={fadeUp}
                    className={cn(
                      'group relative flex flex-col overflow-hidden rounded-3xl border border-line/70 bg-white p-8 md:p-9 transition-all duration-500',
                      'hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_28px_64px_rgba(11,18,13,0.09)]',
                    )}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-forest via-gold-soft to-forest transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />

                    <span
                      className="absolute top-7 right-7 font-mono text-xs text-muted/40 select-none"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

                    <div className="flex flex-wrap items-center gap-3 mb-6">
                      <span className="inline-flex items-center justify-center size-14 rounded-2xl bg-forest/[0.08] text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_12px_32px_rgba(20,97,58,0.25)]">
                        <Icon className="size-7" stroke={1.5} />
                      </span>
                      <span className="inline-flex items-center rounded-full bg-sand px-3 py-1 text-xs font-semibold uppercase tracking-wide text-ink/60">
                        {solution.tag}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl font-semibold text-ink mb-3 pr-10 text-balance">
                      {solution.title}
                    </h3>
                    <p className="text-muted leading-relaxed mb-6 text-pretty">
                      {solution.longDescription}
                    </p>

                    <ul className="space-y-2.5 mb-8 flex-1">
                      {solution.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2.5 text-sm text-ink/75">
                          <IconCircleCheck
                            className="size-4 shrink-0 text-forest mt-0.5"
                            stroke={2}
                          />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-2 text-sm font-semibold text-forest transition-colors hover:text-forest-soft"
                    >
                      Discuss this solution
                      <IconArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        stroke={2}
                      />
                    </Link>
                  </motion.article>
                )
              })}
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <StaggerGroup>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <motion.div variants={fadeUp} className="lg:col-span-5">
                <span className="inline-flex items-center gap-2 rounded-full bg-forest/[0.08] px-4 py-1.5 text-xs font-semibold uppercase tracking-wide text-forest mb-5">
                  <IconSparkles className="size-3.5" stroke={2} />
                  Our approach
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-5 text-balance">
                  Every solution is delivered through{' '}
                  <span className="text-forest">TransformAction™</span>
                </h2>
                <p className="text-muted leading-relaxed mb-8 text-pretty">
                  Our proprietary four-phase methodology ensures each engagement moves from
                  discovery to measurable impact — with expert support at every step.
                </p>
                <Link
                  href="/transformaction"
                  className="group inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-soft"
                >
                  Discover TransformAction™
                  <IconArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    stroke={2}
                  />
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="lg:col-span-7 rounded-3xl border border-line/70 bg-white p-8 md:p-10"
              >
                <h3 className="font-heading text-xl font-semibold text-ink mb-6">
                  How we work with you
                </h3>
                <ul className="space-y-4">
                  {deliveryPoints.map((point) => (
                    <li key={point} className="flex gap-3.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                        <IconCircleCheck className="size-4" stroke={2} />
                      </span>
                      <span className="text-ink/80 leading-relaxed pt-1">{point}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            </div>
          </StaggerGroup>
        </div>
      </section>
    </>
  )
}
