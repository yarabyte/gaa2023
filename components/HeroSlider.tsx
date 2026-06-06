'use client'

import { useCallback, useEffect, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { AnimatePresence, motion } from 'framer-motion'
import { IconArrowRight, IconChevronLeft, IconChevronRight } from '@tabler/icons-react'
import { cn } from '@/lib/utils'

interface Slide {
  image: string
  alt: string
  eyebrow: string
  title: string
  subtitle: string
}

const slides: Slide[] = [
  {
    image: '/hero/leadership-summit.png',
    alt: 'African business leaders collaborating in a modern conference space',
    eyebrow: 'Leadership · Strategy · Impact',
    title: "Building Tomorrow's Advocacy Landscape",
    subtitle:
      'Empowering organizations to create meaningful, measurable change through strategic advocacy and principled leadership.',
  },
  {
    image: '/hero/community-impact.png',
    alt: 'A leader speaking to an engaged community gathering at golden hour',
    eyebrow: 'Community · Voice · Change',
    title: 'Advocacy That Moves Communities',
    subtitle:
      'We help mission-driven organizations turn conviction into coalitions and coalitions into lasting transformation.',
  },
  {
    image: '/hero/strategy-session.png',
    alt: 'A focused strategy planning session around a table',
    eyebrow: 'Evidence · Insight · Results',
    title: 'Strategy Grounded in Evidence',
    subtitle:
      'Data-led planning and disciplined execution that make your impact visible, repeatable, and undeniable.',
  },
]

const AUTOPLAY_MS = 6000

export function HeroSlider({ className }: { className?: string }) {
  const [index, setIndex] = useState(0)
  const [paused, setPaused] = useState(false)

  const goTo = useCallback((next: number) => {
    setIndex((next + slides.length) % slides.length)
  }, [])

  const next = useCallback(() => goTo(index + 1), [goTo, index])
  const prev = useCallback(() => goTo(index - 1), [goTo, index])

  useEffect(() => {
    if (paused) return
    const id = setInterval(() => {
      setIndex((current) => (current + 1) % slides.length)
    }, AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, index])

  const active = slides[index]

  return (
    <section
      aria-label="Featured highlights"
      aria-roledescription="carousel"
      className={cn(
        'relative min-h-[100dvh] h-[100dvh] w-full overflow-hidden bg-ink',
        className,
      )}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Slides */}
      <AnimatePresence mode="sync">
        <motion.div
          key={index}
          className="absolute inset-0"
          initial={{ opacity: 0, scale: 1.06 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }}
          transition={{ opacity: { duration: 1 }, scale: { duration: 6, ease: 'linear' } }}
        >
          <Image
            src={active.image || '/placeholder.svg'}
            alt={active.alt}
            fill
            priority={index === 0}
            sizes="100vw"
            className="object-cover"
          />
        </motion.div>
      </AnimatePresence>

      {/* Overlays for legibility */}
      <div className="absolute inset-0 bg-ink/70" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to right, rgba(22,22,44,0.92) 0%, rgba(22,22,44,0.55) 45%, rgba(22,22,44,0.25) 100%)',
        }}
      />

      {/* Content */}
      <div className="relative z-10 flex h-full items-center">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              >
                <span className="eyebrow text-gold-soft">{active.eyebrow}</span>
                <h1 className="font-heading text-4xl sm:text-5xl lg:text-6xl font-bold text-cream mt-4 mb-6 text-balance leading-[1.05]">
                  {active.title}
                </h1>
                <p className="text-lg text-cream/75 max-w-xl mb-9 text-pretty leading-relaxed">
                  {active.subtitle}
                </p>
              </motion.div>
            </AnimatePresence>

            <div className="flex gap-4 flex-wrap">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-ink transition-colors hover:bg-gold-soft"
              >
                Get Started
                <IconArrowRight className="size-4" stroke={2} />
              </Link>
              <Link
                href="/gaa-2030"
                className="inline-flex items-center rounded-full border border-cream/30 px-7 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-cream hover:text-ink"
              >
                Learn More
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Arrow controls */}
      <div className="absolute inset-x-0 bottom-6 sm:bottom-8 z-20 mx-auto flex max-w-7xl flex-col-reverse gap-4 px-4 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        {/* Dots */}
        <div className="flex items-center gap-3" role="tablist" aria-label="Choose slide">
          {slides.map((slide, i) => (
            <button
              key={slide.image}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => goTo(i)}
              className="group relative h-1.5 overflow-hidden rounded-full bg-cream/25 transition-all duration-300"
              style={{ width: i === index ? 44 : 18 }}
            >
              {i === index && (
                <motion.span
                  key={`fill-${index}-${paused}`}
                  className="absolute inset-0 bg-gold"
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: paused ? 0.35 : 1 }}
                  transition={{ duration: paused ? 0.3 : AUTOPLAY_MS / 1000, ease: 'linear' }}
                  style={{ transformOrigin: 'left' }}
                />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={prev}
            aria-label="Previous slide"
            className="flex size-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink"
          >
            <IconChevronLeft className="size-5" stroke={2} />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Next slide"
            className="flex size-11 items-center justify-center rounded-full border border-cream/25 text-cream transition-colors hover:bg-cream hover:text-ink"
          >
            <IconChevronRight className="size-5" stroke={2} />
          </button>
        </div>
      </div>
    </section>
  )
}
