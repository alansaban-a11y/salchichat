import { MessageCircle, Compass, MapPin, ShoppingBag, UserCircle } from 'lucide-react'
import type { Tab } from '../types'
import { useI18n } from '../i18n/I18nContext'

interface BottomNavProps {
  active: Tab
  onChange: (tab: Tab) => void
  unreadChats: number
}

const NAV: { id: Tab; icon: typeof MessageCircle }[] = [
  { id: 'discover', icon: Compass },
  { id: 'chats', icon: MessageCircle },
  { id: 'map', icon: MapPin },
  { id: 'shop', icon: ShoppingBag },
  { id: 'profile', icon: UserCircle },
]

export function BottomNav({ active, onChange, unreadChats }: BottomNavProps) {
  const { t } = useI18n()

  return (
    <nav
      className="safe-nav lg:hidden flex glass-nav border-t border-border/60 px-1 pt-2 pb-2.5 shrink-0"
      aria-label="Main navigation"
    >
      {NAV.map(item => {
        const Icon = item.icon
        const isActive = active === item.id

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            aria-current={isActive ? 'page' : undefined}
            aria-label={t.nav[item.id]}
            className={`relative flex-1 flex flex-col items-center gap-0.5 text-[9px] font-semibold transition-all duration-200 rounded-2xl py-2 min-h-[52px] justify-center ${
              isActive ? 'text-primary' : 'text-nav-muted hover:text-ink'
            }`}
          >
            {isActive && (
              <span className="absolute inset-x-1 inset-y-1 bg-primary-light/70 rounded-xl -z-0" aria-hidden />
            )}
            <span className="relative z-[1] flex items-center justify-center">
              <Icon
                size={20}
                strokeWidth={isActive ? 2.5 : 2}
                className={isActive ? 'text-primary' : ''}
              />
              {item.id === 'chats' && unreadChats > 0 && (
                <span className="absolute -top-1.5 -right-3 min-w-[18px] h-[18px] px-1 bg-accent text-white text-[9px] font-bold rounded-full flex items-center justify-center shadow-sm">
                  {unreadChats}
                </span>
              )}
            </span>
            <span className={`relative z-[1] truncate max-w-full px-0.5 ${isActive ? 'text-primary' : ''}`}>
              {t.nav[item.id]}
            </span>
          </button>
        )
      })}
    </nav>
  )
}