'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { fadeUp, lineGrow, staggerContainer, viewport } from '@/lib/motion'
import { siteConfig } from '@/lib/data'

export function QuoteSection() {
  const reduceMotion = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-ink py-16 sm:py-24 md:py-32 px-4 sm:px-6">
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-4 -translate-x-1/2 font-heading text-[16rem] md:text-[22rem] leading-none text-cream/[0.04] select-none"
        initial={reduceMotion ? false : { opacity: 0, scale: 0.9 }}
        whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
        viewport={viewport}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
      >
        “
      </motion.span>

      <motion.figure
        className="relative max-w-4xl mx-auto text-center"
        initial="hidden"
        whileInView="visible"
        viewport={viewport}
        variants={reduceMotion ? undefined : staggerContainer}
      >
        <motion.span
          className="block font-heading text-5xl text-gold leading-none mb-2"
          variants={reduceMotion ? undefined : fadeUp}
        >
          “
        </motion.span>
        <motion.blockquote
          className="font-heading text-2xl sm:text-3xl md:text-5xl font-medium text-cream leading-[1.25] text-balance"
          variants={reduceMotion ? undefined : fadeUp}
        >
          Advocacy is not about being heard. It is about creating the conditions in which{' '}
          <span className="text-gold">change becomes inevitable.</span>
        </motion.blockquote>
        <motion.figcaption
          className="mt-10 flex items-center justify-center gap-4"
          variants={reduceMotion ? undefined : fadeUp}
        >
          <motion.span
            className="h-px w-10 bg-cream/30 origin-center"
            aria-hidden="true"
            variants={reduceMotion ? undefined : lineGrow}
          />
          <span className="eyebrow text-cream/60">{siteConfig.name} · Our Conviction</span>
          <motion.span
            className="h-px w-10 bg-cream/30 origin-center"
            aria-hidden="true"
            variants={reduceMotion ? undefined : lineGrow}
          />
        </motion.figcaption>
      </motion.figure>
    </section>
  )
}
