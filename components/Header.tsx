'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useMemo, useState } from 'react'
import { LanguageSwitcher } from '@/components/LanguageSwitcher'
import { useLanguage } from '@/hooks/use-language'
import { getNavigationItems, getSecondaryNavigationItems } from '@/lib/i18n'
import { siteConfig } from '@/lib/data'
import { cn } from '@/lib/utils'

export function Header() {
  const { lang, t } = useLanguage()
  const navigationItems = useMemo(() => getNavigationItems(lang), [lang])
  const secondaryLinks = useMemo(() => getSecondaryNavigationItems(lang), [lang])
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const pathname = usePathname()
  const overHero = !scrolled

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = isOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [isOpen])

  const cta = navigationItems[navigationItems.length - 1]
  const headerLinks = navigationItems.slice(0, 2)

  return (
    <>
      {/* Top secondary menu — scrolls with the page */}
      <div
        className={cn(
          'relative z-40 w-full transition-all duration-300',
          overHero ? 'bg-transparent' : 'bg-cream/95 backdrop-blur-md',
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-7 pb-2 flex items-center justify-end gap-3 sm:gap-4">
          <nav
            className="flex items-center gap-3 sm:gap-4"
            aria-label="Secondary menu"
          >
            {secondaryLinks.map((item) => {
              const active = pathname === item.href
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    'text-[10px] font-semibold uppercase tracking-[0.12em] transition-colors',
                    overHero
                      ? active
                        ? 'text-gold-soft'
                        : 'text-cream/85 hover:text-cream'
                      : active
                        ? 'text-forest'
                        : 'text-muted hover:text-ink',
                  )}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>
          <LanguageSwitcher variant={overHero ? 'light' : 'default'} compact />
        </div>
        <div
          className={cn(
            'h-px w-full',
            overHero ? 'bg-cream/10' : 'bg-line/25',
          )}
          aria-hidden="true"
        />
      </div>

      {/* Main navigation — sticky */}
      <header
        className={cn(
          'sticky top-0 z-50 w-full transition-all duration-300',
          overHero
            ? 'bg-transparent'
            : 'bg-cream/90 backdrop-blur-md border-b border-line shadow-[0_1px_24px_rgba(11,18,13,0.06)]',
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-18 py-4 flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-2 shrink-0" aria-label={`${siteConfig.name} home`}>
            <span
              className={cn(
                'flex items-center justify-center size-9 rounded-full font-heading text-lg font-bold transition-colors',
                overHero
                  ? 'bg-cream/15 border border-cream/30 text-cream'
                  : 'bg-ink text-cream',
              )}
            >
              G
            </span>
            <span
              className={cn(
                'font-heading text-xl font-bold tracking-tight transition-colors',
                overHero ? 'text-cream' : 'text-ink',
              )}
            >
              {siteConfig.name}
            </span>
          </Link>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-6 mr-2">
              {headerLinks.map((item) => {
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'text-sm font-medium transition-colors',
                      overHero
                        ? active
                          ? 'text-gold-soft'
                          : 'text-cream/90 hover:text-cream'
                        : active
                          ? 'text-gold'
                          : 'text-ink hover:text-forest',
                    )}
                  >
                    {item.label}
                  </Link>
                )
              })}
            </div>

            <Link
              href={cta.href}
              className={cn(
                'hidden sm:inline-flex items-center rounded-full px-5 py-2.5 text-sm font-semibold transition-colors',
                overHero
                  ? 'border border-cream/40 text-cream hover:bg-cream hover:text-ink'
                  : 'bg-ink text-cream hover:bg-forest',
              )}
            >
              {cta.label}
            </Link>

            <button
              className={cn(
                'inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-colors',
                overHero
                  ? 'border-cream/40 text-cream hover:bg-cream/10'
                  : 'border-line text-ink hover:bg-sand',
              )}
              onClick={() => setIsOpen(true)}
              aria-label={t.header.openMenu}
              aria-expanded={isOpen}
              aria-controls="main-menu"
            >
              <span className="flex flex-col gap-[5px]">
                <span className={cn('block h-0.5 w-5 transition-colors', overHero ? 'bg-cream' : 'bg-ink')} />
                <span className={cn('block h-0.5 w-5 transition-colors', overHero ? 'bg-cream' : 'bg-ink')} />
                <span className={cn('block h-0.5 w-5 transition-colors', overHero ? 'bg-cream' : 'bg-ink')} />
              </span>
              <span className="hidden sm:inline">{t.header.menu}</span>
            </button>
          </div>
        </nav>
      </header>

      {/* Overlay */}
      <div
        className={cn(
          'fixed inset-0 z-[110] bg-ink/40 backdrop-blur-sm transition-opacity duration-300',
          isOpen ? 'opacity-100' : 'pointer-events-none opacity-0',
        )}
        onClick={() => setIsOpen(false)}
        aria-hidden="true"
      />

      {/* Slide-out menu panel */}
      <aside
        id="main-menu"
        className={cn(
          'fixed inset-y-0 right-0 z-[110] h-dvh w-full max-w-sm bg-cream shadow-2xl transition-transform duration-300 ease-out flex flex-col',
          isOpen ? 'translate-x-0' : 'translate-x-full',
        )}
        aria-hidden={!isOpen}
      >
        <div className="flex items-center justify-between px-6 h-18 py-4 border-b border-line">
          <span className="font-heading text-lg font-bold text-ink">{t.header.menu}</span>
          <button
            className="p-2 text-ink transition-colors hover:text-forest"
            onClick={() => setIsOpen(false)}
            aria-label={t.header.closeMenu}
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-6 py-6 flex flex-col">
          {navigationItems.map((item, index) => {
            const active = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  'group flex items-baseline gap-3 py-3.5 border-b border-line/60 last:border-0 transition-colors',
                  active ? 'text-gold' : 'text-ink hover:text-forest',
                )}
                onClick={() => setIsOpen(false)}
              >
                <span className="font-mono text-xs text-muted">
                  {String(index + 1).padStart(2, '0')}
                </span>
                <span className="font-heading text-2xl font-semibold tracking-tight">
                  {item.label}
                </span>
              </Link>
            )
          })}
        </nav>

        <div className="px-6 py-6 border-t border-line space-y-4">
          <LanguageSwitcher compact />
          <Link
            href={cta.href}
            className="flex items-center justify-center w-full rounded-full bg-ink px-5 py-3.5 text-sm font-semibold text-cream transition-colors hover:bg-forest"
            onClick={() => setIsOpen(false)}
          >
            {cta.label}
          </Link>
        </div>
      </aside>
    </>
  )
}
