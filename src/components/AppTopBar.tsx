import { useState, useRef, useEffect, useCallback, type CSSProperties } from 'react'
import { createPortal } from 'react-dom'
import { ChevronDown, Globe, X, Search, Check } from 'lucide-react'
import { worldCountries } from '../data/countries'
import { UI_LOCALES } from '../i18n/translations'
import type { Locale } from '../i18n/types'
import { useI18n } from '../i18n/I18nContext'

interface AppTopBarProps {
  filterCountry: string
  onFilterCountryChange: (country: string) => void
  onLocaleChange?: (locale: Locale) => void
}

interface DropdownPos { top: number; right: number }

function useDropdownAnchor() {
  const anchorRef = useRef<HTMLButtonElement>(null)
  const [pos, setPos] = useState<DropdownPos | null>(null)

  const openAt = useCallback(() => {
    const el = anchorRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    setPos({ top: r.bottom + 3, right: window.innerWidth - r.right })
  }, [])

  const close = useCallback(() => setPos(null), [])

  return { anchorRef, pos, openAt, close, isOpen: pos !== null }
}

function TinyBtn({
  btnRef,
  open,
  active,
  onClick,
  title,
  children,
}: {
  btnRef: React.RefObject<HTMLButtonElement | null>
  open: boolean
  active?: boolean
  onClick: (e: React.MouseEvent) => void
  title: string
  children: React.ReactNode
}) {
  return (
    <button
      ref={btnRef}
      type="button"
      title={title}
      aria-label={title}
      aria-expanded={open}
      onClick={e => { e.stopPropagation(); onClick(e) }}
      className={[
        'inline-flex items-center gap-1 h-[26px] px-2 rounded-lg border text-[10px] font-semibold leading-none select-none',
        'glass-surface shadow-[0_2px_8px_rgba(26,18,11,0.06)] transition-all duration-200',
        active ? 'border-primary/40 text-primary bg-primary-light/60' : 'border-border/60 text-ink hover:border-primary/30',
        open ? 'ring-2 ring-primary/15' : '',
      ].join(' ')}
    >
      {children}
      <ChevronDown size={8} strokeWidth={2.5} className={`opacity-50 shrink-0 ${open ? 'rotate-180' : ''}`} />
    </button>
  )
}

function Menu({
  pos,
  width,
  children,
}: {
  pos: DropdownPos
  width: number
  children: React.ReactNode
}) {
  const style: CSSProperties = {
    position: 'fixed',
    top: pos.top,
    right: pos.right,
    width,
    zIndex: 9999,
  }

  return createPortal(
    <div data-topbar-menu style={style} className="glass-nav rounded-xl border border-border/70 card-elevated overflow-hidden text-[10px] animate-dropdown-in">
      {children}
    </div>,
    document.body,
  )
}

export function AppTopBar({ filterCountry, onFilterCountryChange, onLocaleChange }: AppTopBarProps) {
  const { locale, setLocale, t } = useI18n()
  const [countrySearch, setCountrySearch] = useState('')
  const country = useDropdownAnchor()
  const lang = useDropdownAnchor()

  const selectedCountry = worldCountries.find(c => c.name === filterCountry)
  const selectedLocale = UI_LOCALES.find(l => l.id === locale)!

  const filteredCountries = worldCountries.filter(c => {
    const q = countrySearch.toLowerCase()
    return c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q)
  })

  const closeAll = useCallback(() => {
    country.close()
    lang.close()
    setCountrySearch('')
  }, [country, lang])

  const anyOpen = country.isOpen || lang.isOpen

  useEffect(() => {
    if (!anyOpen) return
    const onDoc = (e: MouseEvent) => {
      const el = e.target as Element
      if (country.anchorRef.current?.contains(el)) return
      if (lang.anchorRef.current?.contains(el)) return
      if (el.closest?.('[data-topbar-menu]')) return
      closeAll()
    }
    const onScroll = (e: Event) => {
      if ((e.target as Element)?.closest?.('[data-topbar-menu]')) return
      closeAll()
    }
    document.addEventListener('mousedown', onDoc)
    window.addEventListener('scroll', onScroll, true)
    window.addEventListener('resize', closeAll)
    return () => {
      document.removeEventListener('mousedown', onDoc)
      window.removeEventListener('scroll', onScroll, true)
      window.removeEventListener('resize', closeAll)
    }
  }, [anyOpen, closeAll, country.anchorRef, lang.anchorRef])

  return (
    <div
      className="fixed z-[70] flex items-center gap-1 p-1 rounded-xl glass-nav border border-border/50 pointer-events-auto shadow-[0_4px_20px_rgba(26,18,11,0.08)]"
      style={{ top: 'max(0.5rem, env(safe-area-inset-top))', right: 'max(0.5rem, env(safe-area-inset-right))' }}
      onClick={e => e.stopPropagation()}
    >
      {/* País */}
      <TinyBtn
        btnRef={country.anchorRef}
        open={country.isOpen}
        active={!!filterCountry}
        title={selectedCountry ? selectedCountry.name : t.actions.allCountries}
        onClick={() => {
          if (country.isOpen) country.close()
          else { lang.close(); country.openAt() }
        }}
      >
        <span className="text-[11px] leading-none">{selectedCountry?.flag ?? '🌍'}</span>
        {selectedCountry && <span className="uppercase text-[9px]">{selectedCountry.code}</span>}
      </TinyBtn>

      {country.isOpen && country.pos && (
        <Menu pos={country.pos} width={176}>
          <div className="p-1 border-b border-border-light">
            <div className="relative">
              <Search size={10} className="absolute left-1.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={countrySearch}
                onChange={e => setCountrySearch(e.target.value)}
                placeholder={t.actions.searchCountries}
                className="w-full pl-5 pr-5 py-0.5 bg-app-secondary border border-border rounded text-[10px] outline-none"
                autoFocus
              />
              {countrySearch && (
                <button type="button" onClick={() => setCountrySearch('')} className="absolute right-1 top-1/2 -translate-y-1/2 text-muted">
                  <X size={9} />
                </button>
              )}
            </div>
          </div>
          <div className="app-scroll max-h-36 p-0.5">
            <button
              type="button"
              onClick={() => { onFilterCountryChange(''); closeAll() }}
              className={`w-full flex items-center gap-1 px-1.5 py-1 rounded text-left ${!filterCountry ? 'bg-primary-light text-primary font-bold' : 'hover:bg-app-secondary'}`}
            >
              <Globe size={10} />
              <span className="truncate">{t.actions.allCountries}</span>
              {!filterCountry && <Check size={9} className="ml-auto" />}
            </button>
            {filteredCountries.map(c => (
              <button
                key={c.code}
                type="button"
                onClick={() => { onFilterCountryChange(c.name); closeAll() }}
                className={`w-full flex items-center gap-1 px-1.5 py-1 rounded text-left ${selectedCountry?.code === c.code ? 'bg-primary-light text-primary font-bold' : 'hover:bg-app-secondary'}`}
              >
                <span className="text-[11px]">{c.flag}</span>
                <span className="truncate">{c.name}</span>
                {selectedCountry?.code === c.code && <Check size={9} className="ml-auto" />}
              </button>
            ))}
          </div>
        </Menu>
      )}

      {/* Idioma */}
      <TinyBtn
        btnRef={lang.anchorRef}
        open={lang.isOpen}
        title={t.actions.language}
        onClick={() => {
          if (lang.isOpen) lang.close()
          else { country.close(); lang.openAt() }
        }}
      >
        <span className="text-[11px] leading-none">{selectedLocale.flag}</span>
        <span className="text-[9px]">{selectedLocale.label}</span>
      </TinyBtn>

      {lang.isOpen && lang.pos && (
        <Menu pos={lang.pos} width={88}>
          <div className="p-0.5">
            {UI_LOCALES.map(l => (
              <button
                key={l.id}
                type="button"
                onClick={() => {
                  setLocale(l.id as Locale)
                  onLocaleChange?.(l.id as Locale)
                  closeAll()
                }}
                className={`w-full flex items-center gap-1 px-1.5 py-1 rounded ${locale === l.id ? 'bg-primary-light text-primary font-bold' : 'hover:bg-app-secondary'}`}
              >
                <span className="text-[11px]">{l.flag}</span>
                <span>{l.label}</span>
                {locale === l.id && <Check size={9} className="ml-auto" />}
              </button>
            ))}
          </div>
        </Menu>
      )}
    </div>
  )
}