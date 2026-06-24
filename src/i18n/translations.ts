import type { Locale, Translations } from './types'
import { chipsFor, subtabsFor } from './chipSubtabLabels'
import { LOCALE_CORE } from './localeCore'
import { LAUNCH_COPY } from './localeLaunch'

function build(locale: Locale): Translations {
  return {
    ...LOCALE_CORE[locale],
    ...LAUNCH_COPY[locale],
    chips: chipsFor(locale),
    subtabs: subtabsFor(locale),
  }
}

export const TRANSLATIONS: Record<Locale, Translations> = {
  es: build('es'),
  en: build('en'),
  pt: build('pt'),
  fr: build('fr'),
  de: build('de'),
  ja: build('ja'),
}

export const UI_LOCALES: { id: Locale; flag: string; label: string }[] = [
  { id: 'es', flag: '🇪🇸', label: 'ES' },
  { id: 'en', flag: '🇬🇧', label: 'EN' },
  { id: 'pt', flag: '🇧🇷', label: 'PT' },
  { id: 'fr', flag: '🇫🇷', label: 'FR' },
  { id: 'de', flag: '🇩🇪', label: 'DE' },
  { id: 'ja', flag: '🇯🇵', label: 'JA' },
]