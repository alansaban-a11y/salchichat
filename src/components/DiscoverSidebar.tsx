import { Search, Globe } from 'lucide-react'
import { DISCOVER_CHIPS } from '../data/discoverConstants'
import type { DiscoverChipId } from '../data/discoverConstants'
import { parseWorldSearch } from '../utils/search'
import { useI18n } from '../i18n/I18nContext'
import { Button } from './Button'

interface DiscoverSidebarProps {
  activeChip: DiscoverChipId
  onChipChange: (chip: DiscoverChipId) => void
  worldQuery: string
  onWorldQueryChange: (q: string) => void
  onWorldSearch: (criteria: ReturnType<typeof parseWorldSearch>) => void
  className?: string
  hasActiveFilters?: boolean
  onClearFilters?: () => void
}

export function DiscoverSidebar({
  activeChip,
  onChipChange,
  worldQuery,
  onWorldQueryChange,
  onWorldSearch,
  className = '',
  hasActiveFilters,
  onClearFilters,
}: DiscoverSidebarProps) {
  const { t } = useI18n()

  const handleSearch = () => {
    const criteria = parseWorldSearch(worldQuery)
    onWorldSearch(criteria)
    if (criteria.chipHint) onChipChange(criteria.chipHint as DiscoverChipId)
  }

  return (
    <div className={`flex-1 flex flex-col gap-4 p-5 app-scroll min-h-0 ${className}`}>
      <div className="flex items-center justify-between gap-2">
        <p className="section-label">{t.discover.filters}</p>
        {hasActiveFilters && onClearFilters && (
          <button type="button" onClick={onClearFilters} className="text-xs font-semibold text-accent hover:underline">
            {t.discover.clearFilters}
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        {DISCOVER_CHIPS.map(chip => (
          <Button
            key={chip.id}
            size="xs"
            variant={activeChip === chip.id ? 'pillActive' : 'pill'}
            onClick={() => onChipChange(chip.id)}
          >
            {t.chips[chip.id]}
          </Button>
        ))}
      </div>

      <div className="rounded-2xl p-4 bg-gradient-to-br from-primary-light/60 to-app-secondary border border-border/60 card-shadow">
        <div className="flex items-center gap-2 mb-3">
          <div className="w-8 h-8 rounded-xl bg-surface flex items-center justify-center text-primary shadow-sm">
            <Globe size={16} strokeWidth={2.5} />
          </div>
          <p className="text-xs text-ink-secondary font-semibold leading-snug">{t.discover.heroSub}</p>
        </div>
        <input
          type="text"
          value={worldQuery}
          onChange={e => onWorldQueryChange(e.target.value)}
          onKeyDown={e => e.key === 'Enter' && handleSearch()}
          placeholder={t.discover.searchPlaceholder}
          className="w-full bg-surface border border-border/70 rounded-xl px-3.5 py-2.5 text-sm text-ink mb-3 outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/30 font-medium placeholder:text-muted/70"
        />
        <Button size="sm" fullWidth onClick={handleSearch}>
          <Search size={14} strokeWidth={2.5} />
          {t.discover.searchBtn}
        </Button>
      </div>
    </div>
  )
}