import { useState, useRef, useEffect } from 'react'
import { ChevronDown, Search, Languages, X } from 'lucide-react'
import { worldLanguages, type Language } from '../data/languages'

interface LanguageSelectorProps {
  value: string
  onChange: (language: Language) => void
  onClear?: () => void
  label?: string
  placeholder?: string
  allLabel?: string
  compact?: boolean
}

export function LanguageSelector({
  value,
  onChange,
  onClear,
  label,
  placeholder = 'Seleccionar idioma...',
  allLabel = '🗣️ Todos los idiomas',
  compact,
}: LanguageSelectorProps) {
  const [open, setOpen] = useState(false)
  const [search, setSearch] = useState('')
  const ref = useRef<HTMLDivElement>(null)

  const selected = worldLanguages.find(l => l.name === value)

  const filtered = worldLanguages.filter(l => {
    const q = search.toLowerCase()
    return l.name.toLowerCase().includes(q) || l.region.toLowerCase().includes(q)
  })

  const grouped = filtered.reduce<Record<string, Language[]>>((acc, l) => {
    if (!acc[l.region]) acc[l.region] = []
    acc[l.region].push(l)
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
        <label className="block text-[10px] font-bold text-primary uppercase tracking-wide mb-1.5">{label}</label>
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
            <span className="text-lg">{selected.flag}</span>
            <span className="flex-1 font-medium text-ink truncate">{selected.name}</span>
          </>
        ) : (
          <>
            <Languages size={16} className="text-primary shrink-0" />
            <span className="flex-1 text-muted text-sm">{onClear ? allLabel : placeholder}</span>
          </>
        )}
        <ChevronDown
          size={16}
          className="text-muted shrink-0 transition-transform"
          style={{ transform: open ? 'rotate(180deg)' : undefined }}
        />
      </button>

      {open && (
        <div className="absolute z-50 mt-2 w-full bg-surface rounded-xl card-shadow border border-border overflow-hidden max-h-72 flex flex-col">
          <div className="p-2.5 border-b border-border-light bg-app-secondary">
            <div className="relative">
              <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-muted" />
              <input
                type="text"
                value={search}
                onChange={e => setSearch(e.target.value)}
                placeholder="Buscar idioma..."
                className="w-full pl-8 pr-7 py-2 bg-surface border border-border rounded-lg text-xs text-ink focus:outline-none focus:ring-2 focus:ring-primary/30"
                autoFocus
              />
              {search && (
                <button type="button" onClick={() => setSearch('')} className="absolute right-2 top-1/2 -translate-y-1/2 text-muted hover:text-ink">
                  <X size={14} />
                </button>
              )}
            </div>
          </div>
          <div className="overflow-y-auto flex-1">
            {onClear && (
              <button
                type="button"
                onClick={() => { onClear(); setOpen(false); setSearch('') }}
                className={`w-full flex items-center gap-2.5 px-3 py-2.5 hover:bg-app-secondary transition-colors text-left border-b border-border-light ${
                  !value ? 'bg-primary-light border-l-4 border-primary' : ''
                }`}
              >
                <Languages size={16} className="text-primary" />
                <span className="text-sm font-medium text-ink">{allLabel}</span>
              </button>
            )}
            {Object.entries(grouped).map(([region, langs]) => (
              <div key={region}>
                <div className="px-3 py-1 bg-app-secondary text-[10px] font-bold text-primary uppercase tracking-wider sticky top-0">
                  {region}
                </div>
                {langs.map(lang => (
                  <button
                    key={lang.id}
                    type="button"
                    onClick={() => { onChange(lang); setOpen(false); setSearch('') }}
                    className={`w-full flex items-center gap-2.5 px-3 py-2 hover:bg-app-secondary transition-colors text-left ${
                      selected?.id === lang.id ? 'bg-primary-light border-l-4 border-primary' : ''
                    }`}
                  >
                    <span className="text-lg">{lang.flag}</span>
                    <span className="text-sm font-medium text-ink">{lang.name}</span>
                    {selected?.id === lang.id && (
                      <span className="ml-auto text-[10px] font-bold text-primary">✓</span>
                    )}
                  </button>
                ))}
              </div>
            ))}
            {filtered.length === 0 && (
              <p className="text-center text-muted py-6 text-xs">No se encontraron idiomas</p>
            )}
          </div>
        </div>
      )}
    </div>
  )
}