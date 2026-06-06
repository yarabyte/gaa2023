'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  IconArrowRight,
  IconCircleCheck,
  IconClock,
  IconSchool,
} from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { academyBenefits, academyCourses, academyStats } from '@/lib/data'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

const levelStyles = {
  Beginner: 'bg-forest/10 text-forest',
  Intermediate: 'bg-gold/15 text-ink/80',
  Advanced: 'bg-ink/8 text-ink',
} as const

export function AcademyPageContent() {
  return (
    <>
      <section className="relative overflow-hidden bg-cream py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl">
          <StaggerGroup>
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-end">
              <motion.div variants={fadeUp} className="lg:col-span-7">
                <span className="eyebrow text-gold">GAA Academy</span>
                <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 text-ink leading-[1.05] text-balance">
                  Learn the skills to{' '}
                  <span className="text-forest">advocate with impact</span>
                </h2>
              </motion.div>
              <motion.div variants={fadeUp} className="lg:col-span-5 lg:pb-1">
                <p className="text-muted leading-relaxed text-pretty">
                  Expert-led courses designed for advocacy professionals — practical,
                  flexible, and grounded in real-world experience.
                </p>
              </motion.div>
            </div>

            <motion.div
              variants={fadeUp}
              className="mt-12 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
            >
              {academyStats.map((stat) => (
                <div
                  key={stat.label}
                  className="rounded-2xl border border-line/60 bg-white px-6 py-5 text-center"
                >
                  <p className="font-heading text-3xl font-bold text-forest">{stat.value}</p>
                  <p className="mt-1 text-sm text-muted">{stat.label}</p>
                </div>
              ))}
            </motion.div>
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
            <motion.div variants={fadeUp} className="mb-10 md:mb-14">
              <span className="eyebrow text-forest">Curriculum</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 text-balance">
                Featured Courses
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5 lg:gap-6">
              {academyCourses.map((course, index) => {
                const Icon = course.icon

                return (
                  <motion.article
                    key={course.id}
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

                    <span className="inline-flex items-center justify-center size-14 rounded-2xl bg-forest/[0.08] text-forest mb-6 transition-all duration-500 group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_12px_32px_rgba(20,97,58,0.25)]">
                      <Icon className="size-7" stroke={1.5} />
                    </span>

                    <div className="flex flex-wrap gap-2 mb-4">
                      <span
                        className={cn(
                          'inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold',
                          levelStyles[course.level],
                        )}
                      >
                        {course.level}
                      </span>
                      <span className="inline-flex items-center gap-1 rounded-full bg-sand px-3 py-1 text-xs font-semibold text-ink/70">
                        <IconClock className="size-3" stroke={2} />
                        {course.duration}
                      </span>
                    </div>

                    <h3 className="font-heading text-xl font-semibold text-ink mb-3 pr-8 text-balance">
                      {course.title}
                    </h3>
                    <p className="text-muted text-sm leading-relaxed mb-5 text-pretty">
                      {course.description}
                    </p>

                    <p className="text-xs font-medium uppercase tracking-wide text-ink/50 mb-4">
                      {course.format}
                    </p>

                    <ul className="space-y-2 mb-8 flex-1">
                      {course.highlights.map((highlight) => (
                        <li key={highlight} className="flex gap-2 text-sm text-ink/75">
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
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-forest px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-soft"
                    >
                      Enroll Now
                      <IconArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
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
                  <IconSchool className="size-3.5" stroke={2} />
                  Why GAA Academy
                </span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mb-5 text-balance">
                  Built for professionals who{' '}
                  <span className="text-forest">drive change</span>
                </h2>
                <p className="text-muted leading-relaxed mb-8 text-pretty">
                  Our academy combines rigorous curriculum design with practical tools you
                  can apply from day one — whether you are starting out or leading at scale.
                </p>
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-ink hover:text-cream"
                >
                  Request course information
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
                  Why Choose GAA Academy?
                </h3>
                <ul className="space-y-4">
                  {academyBenefits.map((benefit) => (
                    <li key={benefit} className="flex gap-3.5">
                      <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-gold/15 text-gold">
                        <IconCircleCheck className="size-4" stroke={2} />
                      </span>
                      <span className="text-ink/80 leading-relaxed pt-1">{benefit}</span>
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
