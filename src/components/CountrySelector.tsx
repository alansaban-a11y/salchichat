import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Search, Globe, X } from 'lucide-react'
import { worldCountries, type Country } from '../data/countries'
import { useI18n } from '../i18n/I18nContext'

interface CountrySelectorProps {
  value: string
  onChange: (country: Country) => void
  onClear?: () => void
  label?: string
  placeholder?: string
  allLabel?: string
  compact?: boolean
  variant?: 'dark' | 'light'
}

export function CountrySelector({
  value,
  onChange,
  onClear,
  label,
  placeholder,
  allLabel,
  compact,
}: CountrySelectorProps) {
  const { t } = useI18n()
  const resolvedPlaceholder = placeholder ?? t.actions.searchCountries
  const resolvedAllLabel = allLabel ?? `🌍 ${t.actions.allCountries}`
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  const selected = worldCountries.find(c => c.name === value)

  const filtered = worldCountries.filter(c => {
    const q = search.toLowerCase()
    return c.name.toLowerCase().includes(q) || c.region.toLowerCase().includes(q)
  })

  const grouped = filtered.reduce<Record<string, Country[]>>((acc, c) => {
    if (!acc[c.region]) acc[c.region] = []
    acc[c.region].push(c)
    return acc
  }, {})

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('mousedown', handler)
    return () => document.removeEventListener('mousedown', handler)
  }, [])

  return (
    <div ref={ref} className="relative">
      {label && (
        <label className={`block mb-1.5 text-ink-secondary ${compact ? 'text-[10px] font-bold text-primary uppercase tracking-wide' : 'text-sm font-medium'}`}>
          {label}
        </label>
      )}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className={`w-full flex items-center gap-2 rounded-xl text-left transition-all bg-app-secondary border border-border hover:border-primary/40 ${
          compact ? 'px-3 py-2 text-sm' : 'px-4 py-3'
        }`}
      >
        {selected ? (
          <>
            <span className="text-xl">{selected.flag}</span>
            <div className="flex-1 min-w-0">
              <span className="font-medium text-ink">{selected.name}</span>
              {!compact && <span className="text-xs ml-2 text-muted">{selected.region}</span>}
            </div>
          </>
        ) : (
          <>
            <Globe size={compact ? 16 : 18} className="text-primary shrink-0" />
            <span className={`flex-1 text-muted ${compact ? 'text-sm' : ''}`}>{onClear ? resolvedAllLabel : resolvedPlaceholder}</span>
          </>
        )}
        <ChevronDown size={18} className="text-muted shrink-0 transition-transform" style={{ transform: open ? 'rotate(180deg)' : undefined }} />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full bg-surface rounded-xl card-shadow border border-border overflow-hidden max-h-80 flex flex-col">
          <div className="p-3 border-b border-border-light bg-app-secondary">
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder={resolvedPlaceholder}
                className="w-full pl-9 pr-8 py-2.5 bg-surface border border-border rounded-lg text-sm text-ink focus:outline-none focus:ring-2 focus:ring-primary/30"
                autoFocus
              />
              {search && (
                <button type="button" onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-ink">
                  <X size={16} />
                </button>
              )}
            </div>
            <p className="text-xs text-muted mt-2">{filtered.length} {t.countrySelector.countriesAvailable}</p>
          </div>
          <div className="overflow-y-auto flex-1">
            {onClear && (
              <button
                type="button"
                onClick={() => { onClear(); setOpen(false); setSearch('') }}
                className={`w-full flex items-center gap-2.5 px-4 py-2.5 hover:bg-app-secondary transition-colors text-left border-b border-border-light ${
                  !value ? 'bg-primary-light border-l-4 border-primary' : ''
                }`}
              >
                <Globe size={18} className="text-primary" />
                <span className="text-sm font-medium text-ink">{resolvedAllLabel}</span>
              </button>
            )}
            {Object.entries(grouped).map(([region, countries]) => (
              <div key={region}>
                <div className="px-4 py-1.5 bg-app-secondary text-xs font-bold text-primary uppercase tracking-wider sticky top-0">
                  {region}
                </div>
                {countries.map(country => (
                  <button
                    key={country.code}
                    type="button"
                    onClick={() => { onChange(country); setOpen(false); setSearch('') }}
                    className={`w-full flex items-center gap-3 px-4 py-2.5 hover:bg-app-secondary transition-colors text-left ${
                      selected?.code === country.code ? 'bg-primary-light border-l-4 border-primary' : ''
                    }`}
                  >
                    <span className="text-2xl">{country.flag}</span>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-ink">{country.name}</p>
                      <p className="text-xs text-muted">{country.cities.slice(0, 3).join(' · ')}</p>
                    </div>
                    {selected?.code === country.code && (
                      <span className="text-xs font-bold text-primary bg-primary-light px-2 py-0.5 rounded-full">✓</span>
                    )}
                  </button>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-muted py-8 text-sm">{t.countrySelector.noCountriesFound}</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}