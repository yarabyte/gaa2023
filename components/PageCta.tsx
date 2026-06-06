'use client'

import Link from 'next/link'
import Image from 'next/image'
import { motion, useReducedMotion } from 'framer-motion'
import { IconArrowRight } from '@tabler/icons-react'
import { fadeRight, fadeUp, staggerContainer, viewport } from '@/lib/motion'
import type { PageCtaContent } from '@/lib/page-ctas'

type PageCtaProps = PageCtaContent

export function PageCta({
  eyebrow,
  title,
  titleHighlight,
  description,
  primaryLabel,
  primaryHref,
  secondaryLabel,
  secondaryHref,
  image = '/cta/advocacy-impact.png',
  imageAlt = 'Advocacy in action',
}: PageCtaProps) {
  const reduceMotion = useReducedMotion()
  const resolvedDescription = description

  return (
    <section className="relative bg-ink overflow-hidden">
      <div className="grid lg:grid-cols-12">
        <motion.div
          className="relative z-10 px-6 py-20 sm:px-10 lg:col-span-7 lg:py-28 lg:pl-12 flex items-center"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={reduceMotion ? undefined : staggerContainer}
        >
          <div className="max-w-xl">
            <motion.span className="eyebrow text-gold-soft" variants={reduceMotion ? undefined : fadeUp}>
              {eyebrow}
            </motion.span>
            <motion.h2
              className="font-heading text-4xl md:text-5xl lg:text-6xl font-bold mt-4 text-cream leading-[1.02] text-balance"
              variants={reduceMotion ? undefined : fadeUp}
            >
              {title}{' '}
              {titleHighlight && <span className="text-gold">{titleHighlight}</span>}
            </motion.h2>
            <motion.p
              className="text-lg text-cream/65 max-w-md mt-6 text-pretty"
              variants={reduceMotion ? undefined : fadeUp}
            >
              {resolvedDescription}
            </motion.p>
            <motion.div
              className="mt-9 flex flex-wrap gap-4"
              variants={reduceMotion ? undefined : fadeUp}
            >
              <Link
                href={primaryHref}
                className="group inline-flex items-center gap-3 rounded-full bg-gold px-7 py-4 text-base font-semibold text-ink transition-colors hover:bg-gold-soft"
              >
                {primaryLabel}
                <IconArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" stroke={2} />
              </Link>
              {secondaryLabel && secondaryHref && (
                <Link
                  href={secondaryHref}
                  className="inline-flex items-center rounded-full border border-cream/25 px-7 py-4 text-base font-semibold text-cream transition-colors hover:bg-cream hover:text-ink"
                >
                  {secondaryLabel}
                </Link>
              )}
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          className="relative bg-forest lg:col-span-5 min-h-[280px] lg:min-h-0 overflow-hidden"
          initial="hidden"
          whileInView="visible"
          viewport={viewport}
          variants={reduceMotion ? undefined : fadeRight}
        >
          <motion.div
            className="absolute inset-0"
            variants={
              reduceMotion
                ? undefined
                : {
                    hidden: { scale: 1.08 },
                    visible: { scale: 1, transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] } },
                  }
            }
          >
            <Image
              src={image}
              alt={imageAlt}
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </motion.div>
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(90deg, rgba(11,18,13,0.6) 0%, rgba(11,18,13,0.15) 45%, rgba(11,18,13,0) 100%)',
            }}
            aria-hidden="true"
          />
          <div
            className="absolute inset-y-0 -left-px hidden w-24 bg-ink lg:block"
            style={{ clipPath: 'polygon(0 0, 100% 0, 0 100%)' }}
            aria-hidden="true"
          />
        </motion.div>
      </div>
    </section>
  )
}
