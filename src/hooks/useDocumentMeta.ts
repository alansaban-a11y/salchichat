import { useEffect } from 'react'
import type { Tab } from '../types'
import { useI18n } from '../i18n/I18nContext'

function setMeta(name: string, content: string, attr: 'name' | 'property' = 'name') {
  const el = document.querySelector(`meta[${attr}="${name}"]`)
  if (el) el.setAttribute('content', content)
}

export function useDocumentMeta(tab: Tab) {
  const { t, locale } = useI18n()

  useEffect(() => {
    const tabLabel = t.nav[tab]
    document.title = `${tabLabel} · SalchiChat`

    setMeta('description', t.meta.description)
    setMeta('og:title', `${tabLabel} · SalchiChat`, 'property')
    setMeta('og:description', t.meta.description, 'property')
    setMeta('twitter:title', `${tabLabel} · SalchiChat`)
    setMeta('twitter:description', t.meta.description)

    const ogLocale = { es: 'es_ES', en: 'en_US', pt: 'pt_BR', fr: 'fr_FR', de: 'de_DE', ja: 'ja_JP' }[locale]
    setMeta('og:locale', ogLocale, 'property')
  }, [tab, t, locale])
}