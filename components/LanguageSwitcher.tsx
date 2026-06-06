'use client'

import { useLanguage } from '@/hooks/use-language'
import type { Language } from '@/lib/i18n'
import { cn } from '@/lib/utils'

const options: { value: Language; label: string }[] = [
  { value: 'en', label: 'EN' },
  { value: 'fr', label: 'FR' },
]

type LanguageSwitcherProps = {
  variant?: 'default' | 'light'
  compact?: boolean
}

export function LanguageSwitcher({ variant = 'default', compact = false }: LanguageSwitcherProps) {
  const { lang, setLang, t } = useLanguage()
  const light = variant === 'light'

  return (
    <div
      className={cn(
        'inline-flex items-center rounded-full border p-0.5 transition-colors',
        light ? 'border-cream/40' : 'border-line',
      )}
      role="group"
      aria-label={t.header.language}
    >
      {options.map(({ value, label }) => {
        const active = lang === value

        return (
          <button
            key={value}
            type="button"
            onClick={() => setLang(value)}
            aria-pressed={active}
            className={cn(
              'rounded-full font-semibold transition-colors',
              compact ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs',
              light
                ? active
                  ? 'bg-cream text-ink'
                  : 'text-cream/70 hover:text-cream'
                : active
                  ? 'bg-ink text-cream'
                  : 'text-muted hover:text-ink',
            )}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
