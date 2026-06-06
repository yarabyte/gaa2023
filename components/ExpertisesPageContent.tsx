'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  IconArrowRight,
  IconAward,
  IconBriefcase,
  IconCircleCheck,
  IconLayoutGrid,
  IconUsers,
} from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { expertiseStats, expertiseTeamPoints, expertises } from '@/lib/data'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

const expertiseStatIcons = [IconAward, IconLayoutGrid, IconBriefcase]

export function ExpertisesPageContent() {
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
                <span className="eyebrow text-forest">Our expertise</span>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-bold mt-4 text-ink leading-[1.05] text-balance">
                  Deep knowledge across the{' '}
                  <span className="text-forest">advocacy spectrum</span>
                </h2>
              </motion.div>
              <motion.div variants={fadeUp} className="lg:col-span-5 lg:pb-1">
                <p className="text-muted leading-relaxed text-pretty">
                  From policy halls to community streets — our experts bring over 15 years of
                  experience to every challenge your organization faces.
                </p>
                <Link
                  href="#expertise-domains"
                  className="group inline-flex items-center gap-2 mt-6 text-sm font-semibold text-forest transition-colors hover:text-forest-soft"
                >
                  Explore our domains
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
              {expertiseStats.map((stat, index) => {
                const Icon = expertiseStatIcons[index]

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

                    <span
                      className="absolute top-5 right-5 font-mono text-xs text-muted/35 select-none"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>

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
        id="expertise-domains"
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
            <motion.div variants={fadeUp} className="mb-10 md:mb-14">
              <span className="eyebrow text-forest">Domains</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 text-balance">
                Four pillars of advocacy excellence
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 lg:gap-6">
              {expertises.map((expertise, index) => {
                const Icon = expertise.icon

                return (
                  <motion.article
                    key={expertise.id}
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
                        {expertise.tag}
                      </span>
                    </div>

                    <h3 className="font-heading text-2xl font-semibold text-ink mb-3 pr-10 text-balance">
                      {expertise.title}
                    </h3>
                    <p className="text-muted leading-relaxed mb-6 text-pretty">
                      {expertise.longDescription}
                    </p>

                    <ul className="space-y-2.5 mb-8 flex-1">
                      {expertise.highlights.map((highlight) => (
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
                      Work with our experts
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

      <section className="relative overflow-hidden bg-forest py-16 md:py-24 px-4 sm:px-6 lg:px-8 text-cream">
        <div
          className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-gold/[0.12] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full bg-cream/[0.06] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <StaggerGroup>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <motion.div variants={fadeUp} className="lg:col-span-5 text-center lg:text-left">
                <span className="eyebrow text-gold-soft">Our people</span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold mt-4 mb-5 text-balance">
                  Our Expert Team
                </h2>
                <p className="text-cream/70 leading-relaxed mb-8 text-pretty">
                  With over 15 years of combined expertise in advocacy, policy, and social
                  impact, our team brings unparalleled knowledge to every project.
                </p>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-white"
                >
                  Meet Our Team
                  <IconArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    stroke={2}
                  />
                </Link>
              </motion.div>

              <motion.div
                variants={fadeUp}
                className="lg:col-span-7 rounded-3xl border border-cream/15 bg-cream/[0.08] p-8 md:p-10"
              >
                <div className="flex items-center gap-3 mb-6">
                  <span className="inline-flex items-center justify-center size-10 rounded-xl bg-cream/10 text-cream">
                    <IconUsers className="size-5" stroke={1.5} />
                  </span>
                  <h3 className="font-heading text-xl font-semibold text-cream">
                    What our team brings
                  </h3>
                </div>
                <ul className="space-y-4">
                  {expertiseTeamPoints.map((point) => (
                    <li key={point} className="flex gap-3.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-cream/10 text-cream">
                        <IconCircleCheck className="size-4" stroke={2} />
                      </span>
                      <span className="text-cream/75 leading-relaxed pt-1">{point}</span>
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
