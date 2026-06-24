import type { Tab } from '../types'
import { useI18n } from '../i18n/I18nContext'
import { BackButton } from './BackButton'
import { Logo } from './Logo'
import { SearchField } from './SearchField'

interface SidebarHeaderProps {
  activeTab: Tab | null
  onTabChange: (tab: Tab) => void
  onGoHome: () => void
  onBack?: () => void
  showBack?: boolean
  searchQuery: string
  onSearchChange: (q: string) => void
  searchPlaceholder?: string
}

const TABS: Tab[] = ['discover', 'chats', 'map', 'shop', 'contacts', 'ranking', 'profile']

export function SidebarHeader({ activeTab, onTabChange, onGoHome, onBack, showBack, searchQuery, onSearchChange, searchPlaceholder }: SidebarHeaderProps) {
  const { t } = useI18n()

  return (
    <div className="shrink-0 bg-surface">
      <div className="px-5 pt-5 pb-4 border-b border-border-light">
        <div className="flex items-center justify-between mb-4">
          <Logo size="md" showTagline onClick={onGoHome} />
          {showBack && onBack ? (
            <BackButton onClick={onBack} className="!ml-0 !p-2" />
          ) : (
            <div className="w-8" aria-hidden />
          )}
        </div>
        <SearchField
          value={searchQuery}
          onChange={onSearchChange}
          placeholder={searchPlaceholder ?? t.search.default}
        />
      </div>

      <div className="flex px-3 gap-0.5 border-b border-border-light bg-surface">
        {TABS.map(tabId => (
          <button
            key={tabId}
            type="button"
            onClick={() => onTabChange(tabId)}
            aria-current={activeTab === tabId ? 'page' : undefined}
            className={`flex-1 text-center py-3.5 text-xs font-semibold transition-all duration-200 min-h-[44px] relative ${
              activeTab === tabId
                ? 'text-primary'
                : 'text-muted hover:text-ink'
            }`}
          >
            {t.nav[tabId]}
            {activeTab === tabId && (
              <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-8 h-0.5 bg-primary rounded-full" aria-hidden />
            )}
          </button>
        ))}
      </div>
    </div>
  )
}