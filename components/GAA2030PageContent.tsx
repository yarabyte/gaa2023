'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  IconArrowRight,
  IconCircleCheck,
  IconRocket,
  IconTarget,
  IconWorld,
} from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import {
  siteConfig,
  vision2030Commitments,
  vision2030Pillars,
  vision2030Stats,
} from '@/lib/data'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

const visionStatIcons = [IconTarget, IconRocket, IconWorld]

export function GAA2030PageContent() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream py-16 md:py-24 px-4 sm:px-6 lg:px-8">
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
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <motion.div variants={fadeUp} className="lg:col-span-7">
                <span className="eyebrow text-forest">Vision 2030</span>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-bold mt-4 text-ink leading-[1.05] text-balance">
                  A global movement for{' '}
                  <span className="text-forest">lasting change</span>
                </h2>
              </motion.div>
              <motion.div variants={fadeUp} className="lg:col-span-5 lg:pb-1">
                <p className="text-muted leading-relaxed text-pretty">
                  {siteConfig.name} represents our collective commitment to reimagining
                  advocacy on a global scale — with a clear horizon and measurable ambition.
                </p>
                <Link
                  href="#vision-pillars"
                  className="group inline-flex items-center gap-2 mt-6 text-sm font-semibold text-forest transition-colors hover:text-forest-soft"
                >
                  Explore the pillars
                  <IconArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    stroke={2}
                  />
                </Link>
              </motion.div>
            </div>

            <motion.div
              variants={fadeUp}
              className="mt-12 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5"
            >
              {vision2030Stats.map((stat, index) => {
                const Icon = visionStatIcons[index]

                return (
                  <article
                    key={stat.label}
                    className={cn(
                      'group relative overflow-hidden rounded-3xl border border-line/70 bg-white p-6 md:p-7 transition-all duration-500',
                      'hover:-translate-y-1 hover:border-forest/20 hover:shadow-[0_20px_48px_rgba(11,18,13,0.08)]',
                    )}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-forest via-gold-soft to-forest transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <span className="inline-flex items-center justify-center size-12 rounded-2xl bg-forest/[0.08] text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_10px_28px_rgba(20,97,58,0.22)]">
                      <Icon className="size-6" stroke={1.5} />
                    </span>
                    <p className="font-heading text-4xl md:text-[2.75rem] font-bold text-forest mt-5 leading-none tabular-nums">
                      {stat.value}
                    </p>
                    <p className="mt-2 text-sm font-medium text-muted leading-snug">{stat.label}</p>
                  </article>
                )
              })}
            </motion.div>
          </StaggerGroup>
        </div>
      </section>

      <section
        id="vision-pillars"
        className="relative overflow-hidden bg-sand py-16 md:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      >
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
            <motion.div variants={fadeUp} className="max-w-3xl mb-10 md:mb-14">
              <span className="eyebrow text-forest">Core pillars</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 mb-5 text-balance">
                Three foundations for 2030
              </h2>
              <p className="text-muted leading-relaxed text-pretty">
                By {siteConfig.year}, we envision a world where organizations of all sizes have
                the tools, knowledge, and support they need to drive meaningful change. Our
                initiative focuses on three core pillars:
              </p>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 lg:gap-6">
              {vision2030Pillars.map((pillar, index) => {
                const Icon = pillar.icon

                return (
                  <motion.article
                    key={pillar.title}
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

                    <span className="inline-flex items-center justify-center size-14 rounded-2xl bg-forest/[0.08] text-forest mb-6 transition-all duration-500 group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_12px_32px_rgba(20,97,58,0.25)]">
                      <Icon className="size-7" stroke={1.5} />
                    </span>

                    <h3 className="font-heading text-xl md:text-2xl font-semibold text-ink mb-3 text-balance">
                      {pillar.title}
                    </h3>
                    <p className="text-muted leading-relaxed flex-1 text-pretty">{pillar.text}</p>
                  </motion.article>
                )
              })}
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-12 md:py-16 px-4 sm:px-6 lg:px-8 text-cream">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(11,18,13,0.5) 0%, rgba(20,97,58,0.12) 50%, rgba(11,18,13,0.45) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.035]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-24 right-0 size-64 rounded-full bg-gold/[0.1] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl">
          <StaggerGroup>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              <motion.div variants={fadeUp} className="lg:col-span-5">
                <span className="eyebrow text-gold-soft">Our commitment</span>
                <h2 className="font-heading text-2xl md:text-3xl font-bold mt-3 text-balance leading-tight">
                  What we are building toward
                </h2>
                <p className="text-cream/65 text-sm md:text-base leading-relaxed mt-3 text-pretty">
                  An operational commitment to how we partner, deliver, and measure progress
                  through 2030.
                </p>
                <Link
                  href="/contact"
                  className="group mt-5 inline-flex items-center gap-2 rounded-full bg-cream px-6 py-3 text-sm font-semibold text-forest transition-colors hover:bg-white"
                >
                  Become a partner
                  <IconArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    stroke={2}
                  />
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="lg:col-span-7 rounded-2xl bg-transparent p-5 md:p-6"
              >
                <ul className="flex flex-col gap-2.5">
                  {vision2030Commitments.map((commitment, index) => (
                    <li
                      key={commitment}
                      className="flex gap-3 rounded-xl bg-cream/5 px-4 py-3.5"
                    >
                      <span className="flex size-7 shrink-0 items-center justify-center rounded-full bg-cream/10 text-cream">
                        <IconCircleCheck className="size-3.5" stroke={2} />
                      </span>
                      <span className="text-sm text-cream/80 leading-snug pt-0.5">{commitment}</span>
                      <span className="sr-only">{index + 1}</span>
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
