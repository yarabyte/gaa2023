'use client'

import { motion } from 'framer-motion'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { transformActionPhases } from '@/lib/data'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

export function TransformActionPhases() {
  return (
    <section className="relative overflow-hidden bg-sand py-16 md:py-24 px-4 sm:px-6 lg:px-8">
      <div
        className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-forest/[0.05] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full bg-gold/[0.07] blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-4xl">
        <StaggerGroup>
          <motion.div variants={fadeUp} className="mb-10 md:mb-14 text-center md:text-left">
            <span className="eyebrow text-forest">Framework</span>
            <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 text-balance">
              The 4 Phases of TransformAction™
            </h2>
          </motion.div>

          <div className="relative">
            <div
              className="absolute left-[1.75rem] top-8 bottom-8 hidden w-px bg-gradient-to-b from-forest/30 via-gold/40 to-forest/30 md:block"
              aria-hidden="true"
            />

            <div className="space-y-5 md:space-y-6">
              {transformActionPhases.map((phase, index) => {
                const Icon = phase.icon
                const isLast = index === transformActionPhases.length - 1

                return (
                  <motion.article
                    key={phase.phase}
                    variants={fadeUp}
                    className={cn(
                      'group relative flex gap-5 md:gap-6 rounded-3xl border border-line/60 bg-white p-6 md:p-7 transition-all duration-500',
                      'hover:-translate-y-0.5 hover:border-forest/20 hover:shadow-[0_20px_48px_rgba(11,18,13,0.08)]',
                    )}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 rounded-t-3xl bg-gradient-to-r from-forest via-gold-soft to-forest transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />

                    <div className="relative shrink-0">
                      <span
                        className={cn(
                          'relative z-10 flex size-14 items-center justify-center rounded-2xl bg-forest/[0.08] text-forest transition-all duration-500',
                          'group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_12px_28px_rgba(20,97,58,0.22)]',
                        )}
                      >
                        <Icon className="size-7" stroke={1.5} />
                      </span>
                      {!isLast && (
                        <span
                          className="absolute left-1/2 top-full hidden h-[calc(100%+1.5rem)] w-px -translate-x-1/2 bg-forest/15 md:hidden"
                          aria-hidden="true"
                        />
                      )}
                    </div>

                    <div className="min-w-0 flex-1 pt-0.5">
                      <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                        <span className="inline-flex items-center rounded-full bg-forest/[0.07] px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-forest">
                          Phase {phase.phase}
                        </span>
                        <span
                          className="font-mono text-xs text-muted/40 select-none"
                          aria-hidden="true"
                        >
                          {String(phase.phase).padStart(2, '0')}
                        </span>
                      </div>
                      <h3 className="font-heading text-xl md:text-2xl font-semibold text-ink mb-2 text-balance">
                        {phase.title}
                      </h3>
                      <p className="text-ink/75 leading-relaxed text-pretty">{phase.text}</p>
                    </div>
                  </motion.article>
                )
              })}
            </div>
          </div>
        </StaggerGroup>
      </div>
    </section>
  )
}
