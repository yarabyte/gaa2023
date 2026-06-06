'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  IconArrowRight,
  IconCalendar,
  IconClock,
  IconNews,
  IconTags,
  IconTrendingUp,
} from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { articles, insightCategories, insightsStats } from '@/lib/data'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

const insightsStatIcons = [IconNews, IconTags, IconTrendingUp]

const categoryStyles: Record<string, string> = {
  Trends: 'bg-forest/10 text-forest',
  Technology: 'bg-gold/15 text-ink/80',
  Mobilization: 'bg-ink/8 text-ink',
}

function formatDate(date: string) {
  return new Date(date).toLocaleDateString('en-US', {
    month: 'long',
    day: 'numeric',
    year: 'numeric',
  })
}

export function InsightsPageContent() {
  const featured = articles[0]
  const remaining = articles.slice(1)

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
                <span className="eyebrow text-forest">Perspectives</span>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-bold mt-4 text-ink leading-[1.05] text-balance">
                  Ideas that shape{' '}
                  <span className="text-forest">advocacy&apos;s future</span>
                </h2>
              </motion.div>
              <motion.div variants={fadeUp} className="lg:col-span-5 lg:pb-1">
                <p className="text-muted leading-relaxed text-pretty">
                  Analysis, trends, and practical perspectives from our team — helping
                  you stay ahead in a rapidly evolving advocacy landscape.
                </p>
                <Link
                  href="#latest-insights"
                  className="group inline-flex items-center gap-2 mt-6 text-sm font-semibold text-forest transition-colors hover:text-forest-soft"
                >
                  Read latest insights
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
              {insightsStats.map((stat, index) => {
                const Icon = insightsStatIcons[index]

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
                    <p className="font-heading text-4xl md:text-[2.75rem] font-bold text-forest mt-5 leading-none">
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
        id="latest-insights"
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
            <motion.div variants={fadeUp} className="mb-8 md:mb-10">
              <span className="eyebrow text-forest">Latest</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 text-balance">
                Featured insight
              </h2>
            </motion.div>

            <motion.div variants={fadeUp} className="mb-10 md:mb-14">
              <Link href={`/insights/${featured.slug}`} className="group block">
                <article className="grid overflow-hidden rounded-3xl border border-line/70 bg-white transition-all duration-500 hover:-translate-y-1 hover:border-forest/20 hover:shadow-[0_28px_64px_rgba(11,18,13,0.09)] lg:grid-cols-12">
                  <div className="relative min-h-[220px] lg:col-span-5 lg:min-h-0">
                    <Image
                      src={featured.image}
                      alt=""
                      fill
                      sizes="(max-width: 1024px) 100vw, 42vw"
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-ink/20" aria-hidden="true" />
                  </div>
                  <div className="flex flex-col justify-center p-8 md:p-10 lg:col-span-7">
                    <span
                      className={cn(
                        'inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide',
                        categoryStyles[featured.category] ?? 'bg-sand text-ink/70',
                      )}
                    >
                      {featured.category}
                    </span>
                    <h3 className="font-heading text-2xl md:text-3xl font-bold text-ink mt-4 mb-3 text-balance group-hover:text-forest transition-colors">
                      {featured.title}
                    </h3>
                    <p className="text-muted leading-relaxed mb-6 text-pretty">{featured.excerpt}</p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-muted">
                      <span className="inline-flex items-center gap-1.5">
                        <IconCalendar className="size-3.5" stroke={2} />
                        {formatDate(featured.date)}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <IconClock className="size-3.5" stroke={2} />
                        {featured.readTime}
                      </span>
                    </div>
                    <span className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-forest">
                      Read article
                      <IconArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        stroke={2}
                      />
                    </span>
                  </div>
                </article>
              </Link>
            </motion.div>

            <motion.div variants={fadeUp} className="mb-8 -mx-4 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0">
              {insightCategories.map((category) => (
                <span
                  key={category}
                  className={cn(
                    'inline-flex shrink-0 items-center rounded-full px-4 py-2 text-xs font-semibold',
                    category === 'All'
                      ? 'bg-forest text-cream'
                      : 'border border-line/70 bg-white text-ink/70',
                  )}
                >
                  {category}
                </span>
              ))}
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
              {remaining.map((article, index) => (
                <motion.div key={article.id} variants={fadeUp}>
                  <Link href={`/insights/${article.slug}`} className="group block h-full">
                    <article
                      className={cn(
                        'relative flex h-full flex-col overflow-hidden rounded-3xl border border-line/70 bg-white transition-all duration-500',
                        'hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_28px_64px_rgba(11,18,13,0.09)]',
                      )}
                    >
                      <span
                        className="absolute inset-x-0 top-0 z-10 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-forest via-gold-soft to-forest transition-transform duration-500 group-hover:scale-x-100"
                        aria-hidden="true"
                      />

                      <div className="relative h-44 overflow-hidden">
                        <Image
                          src={article.image}
                          alt=""
                          fill
                          sizes="(max-width: 768px) 100vw, 50vw"
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-ink/50 to-transparent" />
                        <span
                          className={cn(
                            'absolute bottom-4 left-4 inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide backdrop-blur-sm',
                            categoryStyles[article.category] ?? 'bg-cream/15 text-cream',
                          )}
                        >
                          {article.category}
                        </span>
                        <span
                          className="absolute top-4 right-4 font-mono text-xs text-cream/50 select-none"
                          aria-hidden="true"
                        >
                          {String(index + 2).padStart(2, '0')}
                        </span>
                      </div>

                      <div className="flex flex-1 flex-col p-6 md:p-7">
                        <h3 className="font-heading text-xl font-semibold text-ink mb-3 text-balance group-hover:text-forest transition-colors">
                          {article.title}
                        </h3>
                        <p className="text-muted text-sm leading-relaxed mb-5 flex-1 text-pretty">
                          {article.excerpt}
                        </p>
                        <div className="flex items-center justify-between gap-4">
                          <div className="flex flex-wrap items-center gap-3 text-xs text-muted">
                            <span className="inline-flex items-center gap-1.5">
                              <IconCalendar className="size-3.5" stroke={2} />
                              {formatDate(article.date)}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                              <IconClock className="size-3.5" stroke={2} />
                              {article.readTime}
                            </span>
                          </div>
                          <IconArrowRight
                            className="size-4 shrink-0 text-forest opacity-0 -translate-x-1 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-0"
                            stroke={2}
                          />
                        </div>
                      </div>
                    </article>
                  </Link>
                </motion.div>
              ))}
            </div>
          </StaggerGroup>
        </div>
      </section>
    </>
  )
}
