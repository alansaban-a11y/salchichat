import type { User } from '../types'
import { PersonCard } from './PersonCard'
import { matchesUserSearch } from '../utils/search'
import { useI18n } from '../i18n/I18nContext'
import { Button } from './Button'

interface ContactsListProps {
  contacts: User[]
  searchQuery: string
  selectedUserId?: string | null
  getUserRating: (id: string) => { average: number; count: number }
  onViewUser: (user: User) => void
  onStartChat: (userId: string) => void
  onAddContact: (userId: string) => void
  onGoDiscover?: () => void
}

export function ContactsList({ contacts, searchQuery, selectedUserId, getUserRating, onViewUser, onStartChat, onAddContact, onGoDiscover }: ContactsListProps) {
  const { t } = useI18n()
  const filtered = contacts.filter(u => matchesUserSearch(u, searchQuery))

  if (contacts.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <p className="text-4xl mb-3">🐶</p>
        <p className="text-ink font-semibold">{t.gang.empty}</p>
        <p className="text-muted text-sm mt-1">{t.gang.emptySub}</p>
        {onGoDiscover && (
          <Button size="sm" className="mt-4" onClick={onGoDiscover}>{t.actions.goDiscover}</Button>
        )}
      </div>
    )
  }

  if (filtered.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <p className="text-ink font-semibold text-sm">{t.gang.noResults}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 app-scroll p-4 flex flex-col gap-2.5 min-h-0">
      <p className="text-xs text-primary font-bold">{filtered.length} {t.gang.count}</p>
      {filtered.map(user => (
        <div
          key={user.id}
          className={`rounded-2xl transition-colors ${selectedUserId === user.id ? 'ring-2 ring-primary/40 bg-primary-light' : ''}`}
        >
          <PersonCard
            user={user}
            rating={getUserRating(user.id)}
            isContact
            onAddContact={() => onAddContact(user.id)}
            onChat={() => onStartChat(user.id)}
            onView={() => onViewUser(user)}
          />
        </div>
      ))}
    </div>
  )
}