'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import {
  IconArrowRight,
  IconBuildingCommunity,
  IconHeartHandshake,
  IconWorld,
} from '@tabler/icons-react'
import { AnimatedCounter } from '@/components/AnimatedCounter'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { fadeUp } from '@/lib/motion'
import { impactMetrics } from '@/lib/data'

const metricIcons = [
  IconBuildingCommunity,
  IconWorld,
  IconHeartHandshake,
]

export function ImpactSection() {
  return (
    <section className="relative bg-forest py-20 md:py-28 px-4 sm:px-6 lg:px-8 overflow-hidden">
      <div
        className="pointer-events-none absolute -top-20 -right-20 size-72 rounded-full bg-gold/[0.12] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-24 -left-16 size-80 rounded-full bg-cream/[0.06] blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.035]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
        aria-hidden="true"
      />

      <div className="relative max-w-7xl mx-auto">
        <StaggerGroup className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          <motion.div variants={fadeUp} className="lg:col-span-4 lg:sticky lg:top-8">
            <span className="eyebrow text-gold-soft">By the numbers</span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 text-cream leading-[1.05] text-balance">
              Impact you can{' '}
              <span className="text-gold-soft">measure</span>
            </h2>
            <p className="text-cream/70 leading-relaxed mt-5 text-pretty">
              Real outcomes from organizations turning principled advocacy into measurable progress, across teams, clients and the continent.
            </p>
            <Link
              href="/impact"
              className="group inline-flex items-center gap-2 mt-8 text-sm font-semibold text-cream transition-colors hover:text-gold-soft"
            >
              View our impact
              <IconArrowRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                stroke={2}
              />
            </Link>
          </motion.div>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-3 gap-4 lg:gap-5">
            {impactMetrics.map((metric, index) => {
              const Icon = metricIcons[index]

              return (
                <motion.div
                  key={metric.label}
                  variants={fadeUp}
                  className="group relative overflow-hidden rounded-2xl border border-cream/12 bg-cream/[0.07] p-7 md:p-8 backdrop-blur-sm transition-all duration-500 hover:border-cream/25 hover:bg-cream/[0.11]"
                >
                  <span
                    className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-gradient-to-r from-gold-soft via-cream/60 to-gold-soft transition-transform duration-500 group-hover:scale-x-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-4 mb-6">
                    <span className="inline-flex items-center justify-center size-16 rounded-2xl bg-cream/10 text-cream transition-colors duration-500 group-hover:bg-cream/20">
                      <Icon className="size-8" stroke={1.5} />
                    </span>
                    <span className="font-mono text-xs text-cream/30 select-none">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <div className="font-heading text-4xl md:text-5xl font-bold text-cream tabular-nums tracking-tight">
                    <AnimatedCounter
                      value={metric.value}
                      prefix={metric.prefix}
                      suffix={metric.suffix}
                    />
                  </div>
                  <p className="mt-3 text-xs font-semibold uppercase tracking-[0.16em] text-cream/65">
                    {metric.label}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </StaggerGroup>
      </div>
    </section>
  )
}
