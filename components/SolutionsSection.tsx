'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { IconArrowRight } from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { fadeUp } from '@/lib/motion'
import { solutions } from '@/lib/data'
import { cn } from '@/lib/utils'

export function SolutionsSection() {
  return (
    <section className="relative overflow-hidden bg-sand py-20 md:py-28 px-4 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-forest/[0.04] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 -left-16 size-96 rounded-full bg-gold/[0.06] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <StaggerGroup>
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 mb-14 md:mb-16 items-end">
            <motion.div variants={fadeUp} className="lg:col-span-7">
              <span className="eyebrow text-forest">What we do</span>
              <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-bold mt-4 text-ink leading-[1.05] text-balance">
                Solutions engineered for{' '}
                <span className="text-forest">lasting change</span>
              </h2>
            </motion.div>
            <motion.div variants={fadeUp} className="lg:col-span-5 lg:pb-1">
              <p className="text-muted leading-relaxed text-pretty">
                Comprehensive, evidence-led approaches that turn ambition into advocacy and advocacy into impact.
              </p>
              <Link
                href="/solutions"
                className="group inline-flex items-center gap-2 mt-6 text-sm font-semibold text-forest transition-colors hover:text-forest-soft"
              >
                Explore all solutions
                <IconArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  stroke={2}
                />
              </Link>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5 lg:gap-6">
            {solutions.map((solution, index) => {
              const Icon = solution.icon

              return (
                <motion.article
                  key={solution.id}
                  variants={fadeUp}
                  className={cn(
                    'group relative flex flex-col overflow-hidden rounded-3xl border border-line/70 bg-white p-8 transition-all duration-500',
                    'hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_28px_64px_rgba(11,18,13,0.09)]',
                  )}
                >
                  <span
                    className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-forest via-gold-soft to-forest transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <span
                    className="absolute top-6 right-6 font-mono text-xs text-muted/40 select-none"
                    aria-hidden="true"
                  >
                    {String(index + 1).padStart(2, '0')}
                  </span>

                  <div>
                    <span className="inline-flex items-center justify-center size-14 rounded-2xl bg-forest/[0.08] text-forest mb-7 transition-all duration-500 group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_12px_32px_rgba(20,97,58,0.25)]">
                      <Icon className="size-7" stroke={1.5} />
                    </span>

                    <h3 className="font-heading text-xl font-semibold text-ink mb-3 pr-8">
                      {solution.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed">
                      {solution.description}
                    </p>
                  </div>

                  <Link
                    href="/solutions"
                    className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink/70 transition-colors group-hover:text-forest"
                  >
                    Learn more
                    <IconArrowRight
                      className="size-4 opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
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
  )
}
