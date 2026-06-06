import type { Language } from './dictionaries'

export const locales = ['en', 'fr'] as const satisfies readonly Language[]

export const defaultLocale: Language = 'en'

export const LOCALE_STORAGE_KEY = 'gaa-locale'

export function isLanguage(value: string | null | undefined): value is Language {
  return value === 'en' || value === 'fr'
}
