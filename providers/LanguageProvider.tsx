'use client'

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react'
import {
  defaultLocale,
  dictionaries,
  isLanguage,
  LOCALE_STORAGE_KEY,
  type Dictionary,
  type Language,
} from '@/lib/i18n'

type LanguageContextValue = {
  lang: Language
  setLang: (lang: Language) => void
  dict: Dictionary
  t: Dictionary
}

const LanguageContext = createContext<LanguageContextValue | null>(null)

function readStoredLanguage(): Language {
  if (typeof window === 'undefined') return defaultLocale

  const stored = localStorage.getItem(LOCALE_STORAGE_KEY)
  if (isLanguage(stored)) return stored

  return defaultLocale
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Language>(defaultLocale)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setLangState(readStoredLanguage())
    setReady(true)
  }, [])

  useEffect(() => {
    if (!ready) return

    localStorage.setItem(LOCALE_STORAGE_KEY, lang)
    document.documentElement.lang = lang
  }, [lang, ready])

  const setLang = useCallback((nextLang: Language) => {
    setLangState(nextLang)
  }, [])

  const dict = useMemo(() => dictionaries[lang], [lang])

  const value = useMemo(
    () => ({ lang, setLang, dict, t: dict }),
    [lang, setLang, dict],
  )

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  )
}

export function useLanguageContext() {
  const context = useContext(LanguageContext)

  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }

  return context
}
