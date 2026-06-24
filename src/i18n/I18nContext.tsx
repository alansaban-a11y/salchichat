import { createContext, useContext, useState, useEffect, useCallback, useMemo, type ReactNode } from 'react'
import type { Locale, Translations } from './types'
import { TRANSLATIONS } from './translations'

const STORAGE_KEY = 'salchichat-locale'

interface I18nContextValue {
  locale: Locale
  t: Translations
  setLocale: (locale: Locale) => void
}

const I18nContext = createContext<I18nContextValue | null>(null)

const SUPPORTED: Record<string, Locale> = { es: 'es', en: 'en', pt: 'pt', fr: 'fr', de: 'de', ja: 'ja' }

function detectBrowserLocale(): Locale {
  const langs = navigator.languages ?? [navigator.language]
  for (const raw of langs) {
    const code = raw.split('-')[0]?.toLowerCase()
    if (code && SUPPORTED[code]) return SUPPORTED[code]
  }
  return 'en'
}

function loadLocale(): Locale {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved && saved in TRANSLATIONS) return saved as Locale
  } catch { /* ignore */ }
  return detectBrowserLocale()
}

export function I18nProvider({ children }: { children: ReactNode }) {
  const [locale, setLocaleState] = useState<Locale>(loadLocale)

  const setLocale = useCallback((next: Locale) => {
    setLocaleState(next)
    localStorage.setItem(STORAGE_KEY, next)
    document.documentElement.lang = next
  }, [])

  useEffect(() => {
    document.documentElement.lang = locale
  }, [locale])

  const value = useMemo<I18nContextValue>(() => ({
    locale,
    t: TRANSLATIONS[locale],
    setLocale,
  }), [locale, setLocale])

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n(): I18nContextValue {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n must be used within I18nProvider')
  return ctx
}