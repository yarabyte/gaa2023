'use client'

import Image from 'next/image'
import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  IconArrowRight,
  IconAward,
  IconBuildingCommunity,
  IconWorld,
} from '@tabler/icons-react'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { siteConfig, storyMilestones, storyStats, storyValues, vision2030Pillars } from '@/lib/data'
import { fadeUp } from '@/lib/motion'
import { cn } from '@/lib/utils'

const storyStatIcons = [IconAward, IconBuildingCommunity, IconWorld]

export function NotreHistoirePageContent() {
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
                <span className="eyebrow text-forest">About us</span>
                <h2 className="font-heading text-4xl md:text-5xl lg:text-[3.25rem] font-bold mt-4 text-ink leading-[1.05] text-balance">
                  Our journey toward{' '}
                  <span className="text-forest">lasting impact</span>
                </h2>
              </motion.div>
              <motion.div variants={fadeUp} className="lg:col-span-5 lg:pb-1">
                <p className="text-muted leading-relaxed text-pretty">
                  {siteConfig.name} was built on a simple belief: advocacy should create
                  measurable change. Over 15 years, that belief has guided everything we do.
                </p>
                <Link
                  href="#our-story"
                  className="group inline-flex items-center gap-2 mt-6 text-sm font-semibold text-forest transition-colors hover:text-forest-soft"
                >
                  Discover our story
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
              {storyStats.map((stat, index) => {
                const Icon = storyStatIcons[index]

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
        id="our-story"
        className="relative overflow-hidden bg-sand py-16 md:py-24 px-4 sm:px-6 lg:px-8 scroll-mt-20"
      >
        <div
          className="pointer-events-none absolute -top-24 -right-24 size-80 rounded-full bg-forest/[0.04] blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl">
          <StaggerGroup>
            <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
              <motion.div variants={fadeUp} className="lg:col-span-6">
                <span className="eyebrow text-forest">Our journey</span>
                <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 mb-6 text-balance">
                  From ambition to achievement
                </h2>
                <div className="space-y-5 text-ink/80 leading-relaxed">
                  <p>
                    {siteConfig.name} was founded with a simple yet powerful mission: to
                    transform how organizations approach advocacy in the modern world. With
                    over 15 years of combined experience in advocacy, policy change, and social
                    impact, our team created a platform designed to bridge the gap between
                    ambition and achievement.
                  </p>
                  <p>
                    We believe that advocacy is not just about speaking up — it&apos;s about
                    creating lasting, measurable impact. Our approach combines strategic
                    thinking, innovative tools, and deep expertise to help organizations
                    navigate complex challenges and drive real change.
                  </p>
                  <p>
                    Today, {siteConfig.name} works with leading organizations across the
                    globe, empowering them to advocate more effectively and achieve their
                    most ambitious goals.
                  </p>
                </div>
              </motion.div>

              <motion.div variants={fadeUp} className="lg:col-span-6">
                <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-line/70 shadow-[0_24px_56px_rgba(11,18,13,0.1)]">
                  <Image
                    src="/hero/community-impact.png"
                    alt="Community advocates working together"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/40 to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6">
                    <p className="font-heading text-xl font-semibold text-cream text-balance">
                      Building tomorrow&apos;s advocacy landscape, together.
                    </p>
                  </div>
                </div>
              </motion.div>
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-cream py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-4xl">
          <StaggerGroup>
            <motion.div variants={fadeUp} className="mb-10 md:mb-14 text-center">
              <span className="eyebrow text-gold">Timeline</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 text-balance">
                Milestones that shaped our path
              </h2>
            </motion.div>

            <div className="relative">
              <div
                className="absolute left-[1.75rem] top-8 bottom-8 hidden w-px bg-gradient-to-b from-forest/30 via-gold/40 to-forest/30 md:block"
                aria-hidden="true"
              />

              <div className="space-y-5 md:space-y-6">
                {storyMilestones.map((milestone) => {
                  const Icon = milestone.icon

                  return (
                    <motion.article
                      key={milestone.year}
                      variants={fadeUp}
                      className={cn(
                        'group relative flex gap-5 md:gap-6 rounded-3xl border border-line/70 bg-white p-6 md:p-7 transition-all duration-500',
                        'hover:-translate-y-0.5 hover:border-forest/20 hover:shadow-[0_20px_48px_rgba(11,18,13,0.08)]',
                      )}
                    >
                      <span
                        className="absolute inset-x-0 top-0 h-0.5 origin-left scale-x-0 bg-gradient-to-r from-forest via-gold-soft to-forest transition-transform duration-500 group-hover:scale-x-100"
                        aria-hidden="true"
                      />

                      <div className="relative shrink-0">
                        <span className="relative z-10 flex size-14 items-center justify-center rounded-2xl bg-forest/[0.08] text-forest transition-all duration-500 group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_12px_28px_rgba(20,97,58,0.22)]">
                          <Icon className="size-7" stroke={1.5} />
                        </span>
                      </div>

                      <div className="min-w-0 flex-1 pt-0.5">
                        <span className="inline-flex items-center rounded-full bg-forest/[0.07] px-2.5 py-0.5 text-xs font-semibold uppercase tracking-wide text-forest">
                          {milestone.year}
                        </span>
                        <h3 className="font-heading text-xl md:text-2xl font-semibold text-ink mt-2 mb-2 text-balance">
                          {milestone.title}
                        </h3>
                        <p className="text-ink/75 leading-relaxed text-pretty">{milestone.text}</p>
                      </div>
                    </motion.article>
                  )
                })}
              </div>
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-sand py-16 md:py-24 px-4 sm:px-6 lg:px-8">
        <div className="relative mx-auto max-w-7xl">
          <StaggerGroup>
            <motion.div variants={fadeUp} className="mb-10 md:mb-14 text-center max-w-2xl mx-auto">
              <span className="eyebrow text-forest">What guides us</span>
              <h2 className="font-heading text-3xl md:text-4xl font-bold text-ink mt-3 text-balance">
                Values at the heart of our work
              </h2>
            </motion.div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
              {storyValues.map((value, index) => {
                const Icon = value.icon

                return (
                  <motion.article
                    key={value.title}
                    variants={fadeUp}
                    className={cn(
                      'group relative flex flex-col overflow-hidden rounded-3xl border border-line/70 bg-white p-7 transition-all duration-500',
                      'hover:-translate-y-1 hover:border-forest/25 hover:shadow-[0_28px_64px_rgba(11,18,13,0.09)]',
                    )}
                  >
                    <span
                      className="absolute top-6 right-6 font-mono text-xs text-muted/40 select-none"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center justify-center size-14 rounded-2xl bg-forest/[0.08] text-forest mb-6 transition-all duration-500 group-hover:bg-forest group-hover:text-cream group-hover:shadow-[0_12px_32px_rgba(20,97,58,0.25)]">
                      <Icon className="size-7" stroke={1.5} />
                    </span>
                    <h3 className="font-heading text-xl font-semibold text-ink mb-3">{value.title}</h3>
                    <p className="text-muted text-sm leading-relaxed text-pretty">{value.text}</p>
                  </motion.article>
                )
              })}
            </div>
          </StaggerGroup>
        </div>
      </section>

      <section className="relative overflow-hidden bg-forest py-20 md:py-28 px-4 sm:px-6 lg:px-8 text-cream">
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(135deg, rgba(11,18,13,0.55) 0%, rgba(20,97,58,0.15) 45%, rgba(11,18,13,0.4) 100%)',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage:
              'linear-gradient(rgba(255,255,255,0.9) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.9) 1px, transparent 1px)',
            backgroundSize: '56px 56px',
          }}
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -top-32 left-1/2 size-[32rem] -translate-x-1/2 rounded-full bg-gold/[0.14] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -right-24 size-96 rounded-full bg-cream/[0.07] blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute top-1/2 -left-32 size-80 -translate-y-1/2 rounded-full bg-forest-soft/40 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-5xl">
          <StaggerGroup>
            <motion.div variants={fadeUp} className="text-center">
              <span className="eyebrow text-gold-soft">Vision 2030</span>
              <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-5 text-balance leading-[1.05]">
                The next chapter:{' '}
                <span className="text-gold-soft">{siteConfig.name}</span>
              </h2>
              <p className="text-cream/70 leading-relaxed mb-10 text-pretty max-w-2xl mx-auto">
                Our story continues with a bold vision for the future of global advocacy —
                democratizing tools, connecting networks, and measuring impact worldwide.
              </p>
              <Link
                href="/gaa-2030"
                className="group inline-flex items-center gap-2 rounded-full bg-cream px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:bg-white"
              >
                Explore {siteConfig.name}
                <IconArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  stroke={2}
                />
              </Link>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="mt-14 md:mt-16 grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-5"
            >
              {vision2030Pillars.map((pillar, index) => {
                const Icon = pillar.icon

                return (
                  <article
                    key={pillar.title}
                    className={cn(
                      'group relative overflow-hidden rounded-2xl border border-cream/12 bg-cream/[0.07] p-6 backdrop-blur-sm transition-all duration-500',
                      'hover:border-cream/25 hover:bg-cream/[0.11]',
                    )}
                  >
                    <span
                      className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold-soft via-cream/60 to-gold-soft transition-transform duration-500 group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                    <span
                      className="absolute top-5 right-5 font-mono text-xs text-cream/25 select-none"
                      aria-hidden="true"
                    >
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="inline-flex items-center justify-center size-12 rounded-2xl bg-cream/10 text-cream mb-5 transition-colors duration-500 group-hover:bg-cream/20">
                      <Icon className="size-6" stroke={1.5} />
                    </span>
                    <h3 className="font-heading text-lg font-semibold text-cream mb-2 text-balance">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-cream/65 leading-relaxed text-pretty">{pillar.summary}</p>
                  </article>
                )
              })}
            </motion.div>
          </StaggerGroup>
        </div>
      </section>
    </>
  )
}
