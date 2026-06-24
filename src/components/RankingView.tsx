import type { User } from '../types'
import { useI18n } from '../i18n/I18nContext'
import { PersonCard } from './PersonCard'
import { matchesUserSearch } from '../utils/search'

interface RankingViewProps {
  users: User[]
  searchQuery: string
  selectedUserId?: string | null
  getUserRating: (id: string) => { average: number; count: number }
  isContact: (id: string) => boolean
  onViewUser: (user: User) => void
  onAddContact: (id: string) => void
  onStartChat: (id: string) => void
  myRating: { average: number; count: number }
}

export function RankingView({ users, searchQuery, selectedUserId, getUserRating, isContact, onViewUser, onAddContact, onStartChat, myRating }: RankingViewProps) {
  const { t } = useI18n()
  const ranked = [...users]
    .map(u => ({ user: u, rating: getUserRating(u.id) }))
    .filter(({ user }) => matchesUserSearch(user, searchQuery))
    .sort((a, b) => {
      if (b.rating.count !== a.rating.count) return b.rating.count - a.rating.count
      return b.rating.average - a.rating.average
    })

  return (
    <div className="flex-1 flex flex-col gap-4 p-5 overflow-hidden min-h-0">
      <div className="rounded-3xl p-[2px] salchi-gradient card-shadow">
        <div className="bg-surface rounded-[22px] p-5 text-center">
          <p className="section-label mb-2">{t.ranking.yourRank}</p>
          <p className="text-4xl font-extrabold text-ink tracking-tight tabular-nums">
            {myRating.average > 0 ? myRating.average.toFixed(1) : '—'}
          </p>
          <p className="text-sm text-muted mt-1.5 font-medium">{myRating.count} {t.ranking.reviews}</p>
        </div>
      </div>
      <p className="section-label">{t.ranking.topVerified}</p>
      <div className="flex-1 app-scroll flex flex-col gap-3 min-h-0">
        {ranked.length === 0 ? (
          <p className="text-center text-muted text-sm py-8">{t.ranking.noResults}</p>
        ) : (
          ranked.slice(0, 8).map(({ user }, i) => (
            <div
              key={user.id}
              className={`relative rounded-2xl transition-all ${selectedUserId === user.id ? 'ring-2 ring-primary/30 bg-primary-light/40' : ''}`}
            >
              <span className="absolute -left-1 -top-1 z-10 w-6 h-6 salchi-gradient text-white text-[11px] font-extrabold rounded-full flex items-center justify-center shadow-sm tabular-nums">
                {i + 1}
              </span>
              <PersonCard
                user={user}
                rating={getUserRating(user.id)}
                isContact={isContact(user.id)}
                onAddContact={() => onAddContact(user.id)}
                onChat={() => onStartChat(user.id)}
                onView={() => onViewUser(user)}
              />
            </div>
          ))
        )}
      </div>
    </div>
  )
}