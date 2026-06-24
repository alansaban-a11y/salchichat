import { useMemo, useState } from 'react'
import { Search, SlidersHorizontal } from 'lucide-react'
import type { User } from '../types'
import { DISCOVER_CHIPS, DISCOVER_SUBTABS, SORT_OPTIONS, type DiscoverChipId, type DiscoverSubTabId, type SortOptionId } from '../data/discoverConstants'
import { parseWorldSearch } from '../utils/search'
import { dedupeShortsByVideoUrl, ensureUniqueShortVideos, getAllShorts, getShortsForUser, getStockShortsForChip, isUserPublishedShort, USERS_WITH_SHORTS, type VibeShort } from '../data/shortsData'
import { useI18n } from '../i18n/I18nContext'
import { Button } from './Button'
import { SearchField } from './SearchField'
import { CreateShortFab } from './CreateShortFab'
import { ShortViewer } from './ShortViewer'
import { ShortsCarousel } from './ShortsCarousel'
import { UserGridCard } from './UserGridCard'
import { Logo } from './Logo'
import { AdBanner } from './AdBanner'
import { Lock } from 'lucide-react'

interface DiscoverMainPanelProps {
  users: { user: User; match: number; rating: { average: number; count: number } }[]
  ownerName: string
  dogName: string
  allShorts: VibeShort[]
  activeChip: DiscoverChipId
  subTab: DiscoverSubTabId
  sortBy: SortOptionId
  onSubTabChange: (id: DiscoverSubTabId) => void
  onSortChange: (id: SortOptionId) => void
  isContact: (id: string) => boolean
  getUser: (id: string) => User | undefined
  onViewUser: (user: User) => void
  onAddContact: (id: string) => void
  onStartChat: (id: string) => void
  onPublishShort: (short: Omit<VibeShort, 'id' | 'views'> & { videoUrl?: string }) => void
  onLikeShort: (shortId: string) => void
  onToast?: (msg: string) => void
  onChipChange: (chip: DiscoverChipId) => void
  worldQuery: string
  onWorldQueryChange: (q: string) => void
  onWorldSearch: (criteria: ReturnType<typeof parseWorldSearch>) => void
  searchQuery: string
  onSearchChange: (q: string) => void
  hasActiveFilters: boolean
  filterCountry: string
  onClearFilters: () => void
  isPremium?: boolean
  onUpgrade?: () => void
  recorderOpen?: boolean
  onRecorderOpenConsumed?: () => void
}

const SORT_KEYS: Record<SortOptionId, 'rating' | 'active' | 'interests'> = {
  rating: 'rating',
  active: 'active',
  interests: 'interests',
}

export function DiscoverMainPanel({
  users, ownerName, dogName, allShorts, activeChip, subTab, sortBy, onSubTabChange, onSortChange, isContact, getUser, onViewUser, onAddContact, onStartChat, onPublishShort, onLikeShort, onToast, onChipChange, worldQuery, onWorldQueryChange, onWorldSearch, searchQuery, onSearchChange, hasActiveFilters, filterCountry, onClearFilters, isPremium = false, onUpgrade, recorderOpen, onRecorderOpenConsumed,
}: DiscoverMainPanelProps) {
  const { t } = useI18n()
  const [activeShort, setActiveShort] = useState<VibeShort | null>(null)
  const chipTitle = t.chips[activeChip]

  const chipShorts = useMemo(() => {
    const stock = getStockShortsForChip(activeChip)
    const userUploads = allShorts.filter(
      s => s.chip === activeChip && isUserPublishedShort(s) && s.videoUrl,
    )
    return dedupeShortsByVideoUrl([...userUploads, ...stock])
  }, [allShorts, activeChip])

  const usersWithShorts = useMemo(() => {
    const ids = new Set(allShorts.map(s => s.userId))
    USERS_WITH_SHORTS.forEach(id => ids.add(id))
    return ids
  }, [allShorts])

  const openUserShorts = (userId: string) => {
    const fromStore = getShortsForUser(allShorts, userId)
    const userShorts = ensureUniqueShortVideos(
      fromStore.length > 0 ? fromStore : getShortsForUser(getAllShorts(), userId),
    ).filter(s => s.videoUrl)
    if (userShorts.length > 0) {
      setActiveShort(userShorts[0])
    } else {
      onToast?.(t.discover.noShorts)
    }
  }

  const handlePublish = (data: Omit<VibeShort, 'id' | 'views'> & { videoUrl?: string }) => {
    onPublishShort(data)
  }

  const handleViewShortAuthor = (userId: string) => {
    const user = users.find(u => u.user.id === userId)?.user ?? getUser(userId)
    if (user) {
      setActiveShort(null)
      onViewUser(user)
    } else {
      onToast?.(t.discover.noUsers)
    }
  }

  const runWorldSearch = () => {
    const criteria = parseWorldSearch(worldQuery)
    onWorldSearch(criteria)
    if (criteria.chipHint) onChipChange(criteria.chipHint as DiscoverChipId)
  }

  return (
    <div className="relative flex-1 flex flex-col min-h-0 bg-app overflow-hidden">
      {/* Hero editorial */}
      <header className="shrink-0 px-5 lg:px-8 pt-6 lg:pt-8 pb-5 border-b border-border/60 bg-surface/60 glass-surface">
        <div className="flex items-start gap-5">
          <div className="hidden sm:block shrink-0 pt-1">
            <Logo size="sm" />
          </div>
          <div className="flex-1 min-w-0">
            <p className="section-label mb-2">{t.discover.filters}</p>
            <h1 className="hero-title text-ink">
              <span className="brand-gradient">{t.discover.hero}</span>
            </h1>
            <p className="text-sm text-muted mt-2 max-w-lg leading-relaxed font-medium">
              {t.discover.heroSub}
            </p>
            {users.length > 0 && (
              <p className="text-xs text-primary font-semibold mt-3 tabular-nums">
                {users.length} · {chipShorts.length} {t.shorts.videos}
              </p>
            )}
          </div>
        </div>
      </header>

      {hasActiveFilters && (
        <div className="flex items-center justify-between gap-3 px-5 lg:px-8 py-2.5 bg-primary-light/50 border-b border-primary/10 shrink-0">
          <span className="text-xs font-semibold text-primary truncate flex items-center gap-1.5">
            <SlidersHorizontal size={13} strokeWidth={2.5} />
            {t.discover.filtersActive}
            {filterCountry ? ` · ${filterCountry}` : ''}
            {activeChip !== 'all' ? ` · ${t.chips[activeChip]}` : ''}
          </span>
          <Button size="xs" variant="pill" onClick={onClearFilters} className="shrink-0">
            {t.discover.clearFilters}
          </Button>
        </div>
      )}

      {/* Mobile filters */}
      <div className="lg:hidden px-5 py-4 border-b border-border-light bg-surface shrink-0 space-y-3">
        <SearchField
          value={searchQuery}
          onChange={onSearchChange}
          placeholder={t.search.discover}
          size="sm"
        />
        <div className="chip-strip -mx-1 px-1">
          {DISCOVER_CHIPS.map(chip => (
            <Button
              key={chip.id}
              size="xs"
              variant={activeChip === chip.id ? 'pillActive' : 'pill'}
              onClick={() => onChipChange(chip.id)}
              className="whitespace-nowrap shrink-0"
            >
              {t.chips[chip.id]}
            </Button>
          ))}
        </div>
        <div className="flex gap-2">
          <input
            type="text"
            value={worldQuery}
            onChange={e => onWorldQueryChange(e.target.value)}
            onKeyDown={e => e.key === 'Enter' && runWorldSearch()}
            placeholder={t.discover.searchPlaceholder}
            className="flex-1 px-4 py-2.5 bg-surface border border-border/80 rounded-2xl text-sm text-ink outline-none focus:ring-2 focus:ring-primary/15 focus:border-primary/30 font-medium placeholder:text-muted/70 shadow-sm"
          />
          <Button size="sm" onClick={runWorldSearch} aria-label={t.discover.searchBtn}>
            <Search size={16} strokeWidth={2.5} />
          </Button>
        </div>
      </div>

      {/* Sub-tabs */}
      <div className="chip-strip px-5 lg:px-8 py-3.5 border-b border-border-light bg-surface shrink-0">
        {DISCOVER_SUBTABS.map(st => (
          <Button
            key={st.id}
            size="xs"
            variant={subTab === st.id ? 'pillActive' : 'pill'}
            onClick={() => onSubTabChange(st.id)}
            className="whitespace-nowrap"
          >
            {t.subtabs[st.id]}
          </Button>
        ))}
      </div>

      {!isPremium && onUpgrade && <AdBanner onUpgrade={onUpgrade} />}

      {/* Main scroll area */}
      <div className="flex-1 app-scroll px-5 lg:px-8 py-5 min-h-0">
        {!isPremium && onUpgrade && (
          <button
            type="button"
            onClick={onUpgrade}
            className="w-full mb-4 flex items-center gap-3 p-3 rounded-2xl border border-amber-200 bg-amber-50/60 hover:bg-amber-50 transition-colors text-left"
          >
            <Lock size={16} className="text-amber-600 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-amber-900">Filtros avanzados Premium</p>
              <p className="text-[10px] text-amber-700">Por tamaño, color, salud y playdates destacados</p>
            </div>
            <span className="text-[10px] font-bold text-amber-800 shrink-0">$4.99/mes →</span>
          </button>
        )}
        <ShortsCarousel
          key={activeChip}
          title={chipTitle}
          shorts={chipShorts}
          highlighted={subTab === 'shorts_trending'}
          onShortClick={setActiveShort}
        />

        {users.length === 0 ? (
          <div className="flex flex-col items-center justify-center min-h-[40vh] text-center py-16 animate-slide-up">
            <div className="w-16 h-16 rounded-2xl bg-primary-light flex items-center justify-center text-3xl mb-4 card-shadow">
              🐶
            </div>
            <p className="text-ink font-bold text-lg">{t.discover.noUsers}</p>
            <p className="text-muted text-sm mt-2 max-w-xs">{t.discover.noUsersSub}</p>
            {hasActiveFilters && (
              <Button size="md" className="mt-6" onClick={onClearFilters}>
                {t.discover.clearFilters}
              </Button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 lg:gap-5">
            {users.map(({ user, match, rating }) => (
              <UserGridCard
                key={user.id}
                user={user}
                rating={rating}
                match={match}
                isContact={isContact(user.id)}
                hasShorts={usersWithShorts.has(user.id)}
                onAddContact={() => onAddContact(user.id)}
                onStartChat={() => onStartChat(user.id)}
                onView={() => onViewUser(user)}
                onViewShorts={() => openUserShorts(user.id)}
              />
            ))}
          </div>
        )}
      </div>

      <CreateShortFab
        activeChip={activeChip}
        ownerName={ownerName}
        dogName={dogName}
        onPublish={handlePublish}
        externalOpen={recorderOpen}
        onExternalOpenConsumed={onRecorderOpenConsumed}
      />

      {activeShort && (
        <ShortViewer
          short={activeShort}
          onClose={() => setActiveShort(null)}
          onLike={() => { onLikeShort(activeShort.id); onToast?.(`🐾 ${t.toast.likeSent}`) }}
          onViewAuthor={() => handleViewShortAuthor(activeShort.userId)}
        />
      )}

      {/* Sort bar */}
      <div className="flex items-center gap-2.5 px-5 lg:px-8 py-3 bg-surface/80 glass-surface border-t border-border/60 shrink-0 flex-wrap safe-bottom-pad">
        <span className="text-xs text-muted font-semibold mr-1">{t.discover.sortBy}</span>
        {SORT_OPTIONS.map(opt => (
          <Button
            key={opt.id}
            size="xs"
            variant={sortBy === opt.id ? 'pillActive' : 'pill'}
            onClick={() => onSortChange(opt.id)}
            className="whitespace-nowrap"
          >
            {t.sort[SORT_KEYS[opt.id]]}
          </Button>
        ))}
      </div>
    </div>
  )
}