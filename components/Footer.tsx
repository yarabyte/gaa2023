'use client'

import Link from 'next/link'
import { motion } from 'framer-motion'
import { StaggerGroup } from '@/components/motion/StaggerGroup'
import { fadeUp } from '@/lib/motion'
import { navigationItems, siteConfig } from '@/lib/data'

export function Footer() {
  return (
    <footer className="bg-cream text-ink border-t border-line">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <StaggerGroup>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16">
            <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-5">
              <Link href="/" className="flex items-center gap-2.5 mb-5">
                <span className="flex items-center justify-center size-9 rounded-full bg-forest text-cream font-heading text-lg font-bold">
                  G
                </span>
                <span className="font-heading text-2xl font-bold">{siteConfig.name}</span>
              </Link>
              <p className="text-muted text-sm leading-relaxed max-w-sm">
                {siteConfig.description}
              </p>
            </motion.div>

            <motion.div variants={fadeUp} className="lg:col-span-3">
              <h4 className="eyebrow text-forest mb-5">Navigation</h4>
              <ul className="space-y-3">
                {navigationItems.slice(1, 6).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ink/70 hover:text-forest transition-colors text-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="lg:col-span-2">
              <h4 className="eyebrow text-forest mb-5">Explore</h4>
              <ul className="space-y-3">
                {navigationItems.slice(6).map((item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="text-ink/70 hover:text-forest transition-colors text-sm"
                    >
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </motion.div>

            <motion.div variants={fadeUp} className="sm:col-span-2 lg:col-span-2">
              <h4 className="eyebrow text-forest mb-5">Stay informed</h4>
              <form
                className="flex flex-col gap-3"
                onSubmit={(e) => e.preventDefault()}
              >
                <input
                  type="email"
                  placeholder="Email address"
                  aria-label="Email address"
                  className="w-full rounded-full bg-white border border-line px-4 py-2.5 text-sm text-ink placeholder:text-muted focus:outline-none focus:border-forest"
                />
                <button
                  type="submit"
                  className="rounded-full bg-forest px-4 py-2.5 text-sm font-semibold text-cream transition-colors hover:bg-forest-soft"
                >
                  Subscribe
                </button>
              </form>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            className="border-t border-line pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          >
            <p className="text-muted text-sm">
              © {new Date().getFullYear()} {siteConfig.name}. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-muted hover:text-forest transition-colors text-sm">
                Privacy
              </a>
              <a href="#" className="text-muted hover:text-forest transition-colors text-sm">
                Terms
              </a>
            </div>
          </motion.div>
        </StaggerGroup>
      </div>
    </footer>
  )
}
