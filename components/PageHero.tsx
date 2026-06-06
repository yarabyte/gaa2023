'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { usePathname } from 'next/navigation'
import { ReactNode } from 'react'
import { Breadcrumb } from '@/components/Breadcrumb'
import { useLanguage } from '@/hooks/use-language'
import { getBreadcrumbItems } from '@/lib/breadcrumbs'
import { PAGE_HERO_HEADER_OFFSET, siteConfig } from '@/lib/data'
import { fadeUp, staggerContainer } from '@/lib/motion'
import { cn } from '@/lib/utils'

interface PageHeroProps {
  title: string
  subtitle?: string
  eyebrow?: string
  breadcrumbLabel?: string
  showBreadcrumb?: boolean
  children?: ReactNode
  backgroundImage?: string
  className?: string
}

export function PageHero({
  title,
  subtitle,
  eyebrow,
  breadcrumbLabel,
  showBreadcrumb = true,
  children,
  backgroundImage = siteConfig.defaultPageHeroImage,
  className,
}: PageHeroProps) {
  const pathname = usePathname()
  const { lang } = useLanguage()
  const breadcrumbItems = getBreadcrumbItems(pathname, lang, breadcrumbLabel ?? title)

  return (
    <section
      className={cn(
        'relative overflow-hidden text-cream',
        '-mt-[var(--page-hero-offset)] pt-[calc(var(--page-hero-offset)+4rem)] pb-16 sm:pt-[calc(var(--page-hero-offset)+5rem)] sm:pb-20 md:pt-[calc(var(--page-hero-offset)+6.5rem)] md:pb-32',
        'min-h-[min(44vh,520px)] sm:min-h-[min(48vh,580px)] md:min-h-[min(52vh,640px)] flex items-center',
        className,
      )}
      style={{ '--page-hero-offset': PAGE_HERO_HEADER_OFFSET } as React.CSSProperties}
    >
      <Image
        src={backgroundImage}
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
        aria-hidden
      />

      <div className="absolute inset-0 bg-ink/55" aria-hidden="true" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'linear-gradient(to bottom, rgba(11,18,13,0.35) 0%, rgba(11,18,13,0.65) 55%, rgba(11,18,13,0.75) 100%)',
        }}
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -top-32 -right-24 size-96 rounded-full opacity-20 blur-3xl"
        style={{ backgroundColor: 'var(--color-gold)' }}
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-20 size-96 rounded-full opacity-15 blur-3xl"
        style={{ backgroundColor: 'var(--color-forest)' }}
        aria-hidden="true"
      />

      <motion.div
        className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        variants={staggerContainer}
        initial="hidden"
        animate="visible"
      >
        <motion.span
          className="eyebrow inline-block text-gold-soft mb-5"
          variants={fadeUp}
        >
          {eyebrow ?? 'Global Advocacy Alliance'}
        </motion.span>
        <motion.h1
          className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold leading-[1.05] text-balance"
          variants={fadeUp}
        >
          {title}
        </motion.h1>
        {showBreadcrumb && (
          <motion.div className="mt-5" variants={fadeUp}>
            <Breadcrumb items={breadcrumbItems} centered />
          </motion.div>
        )}
        {subtitle && (
          <motion.p
            className="mt-4 sm:mt-6 text-base sm:text-lg md:text-xl text-cream/75 max-w-2xl mx-auto leading-relaxed text-pretty px-2 sm:px-0"
            variants={fadeUp}
          >
            {subtitle}
          </motion.p>
        )}
        {children && (
          <motion.div className="mt-10" variants={fadeUp}>
            {children}
          </motion.div>
        )}
      </motion.div>
    </section>
  )
}
