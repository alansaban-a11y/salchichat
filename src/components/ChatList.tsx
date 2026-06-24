import type { Chat, User } from '../types'
import { CURRENT_USER_ID } from '../data/mockData'
import { matchesUserSearch } from '../utils/search'
import { useI18n } from '../i18n/I18nContext'
import { Button } from './Button'

interface ChatListProps {
  chats: Chat[]
  searchQuery: string
  getUser: (id: string) => User | undefined
  getUserRating: (id: string) => { average: number; count: number }
  activeChatId: string | null
  onSelectChat: (chatId: string) => void
  onGoDiscover?: () => void
}

export function ChatList({ chats, searchQuery, getUser, getUserRating, activeChatId, onSelectChat, onGoDiscover }: ChatListProps) {
  const { t } = useI18n()
  const sorted = [...chats].sort((a, b) => b.unread - a.unread)

  const filtered = sorted.filter(chat => {
    const otherId = chat.participantIds.find(id => id !== CURRENT_USER_ID)
    const user = otherId ? getUser(otherId) : undefined
    if (!user) return false
    if (!searchQuery.trim()) return true
    return (
      matchesUserSearch(user, searchQuery) ||
      (chat.lastMessage?.toLowerCase().includes(searchQuery.toLowerCase()) ?? false)
    )
  })

  if (chats.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <p className="text-4xl mb-3">🐾</p>
        <p className="text-ink font-semibold text-sm">{t.chats.empty}</p>
        <p className="text-muted text-xs mt-1">{t.chats.emptySub}</p>
        {onGoDiscover && (
          <Button size="sm" className="mt-4" onClick={onGoDiscover}>{t.actions.goDiscover}</Button>
        )}
      </div>
    )
  }

  if (filtered.length === 0) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center">
        <p className="text-ink font-semibold text-sm">{t.chats.noResults}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 app-scroll min-h-0">
      {filtered.map(chat => {
        const otherId = chat.participantIds.find(id => id !== CURRENT_USER_ID)
        const user = otherId ? getUser(otherId) : undefined
        if (!user) return null
        const rating = getUserRating(user.id)

        return (
          <button
            key={chat.id}
            type="button"
            onClick={() => onSelectChat(chat.id)}
            className={`w-full flex items-center gap-3.5 px-5 py-4 border-b border-border-light/80 hover:bg-surface-hover transition-all text-left ${
              activeChatId === chat.id ? 'bg-primary-light/60 border-l-[3px] border-l-primary' : ''
            }`}
          >
            <div className="relative shrink-0 salchi-ring-subtle">
              <div className="w-12 h-12 rounded-full flex items-center justify-center text-2xl bg-surface">
                {user.avatar}
              </div>
              {user.online && (
                <span className="absolute bottom-0 right-0 w-3 h-3 bg-primary rounded-full border-2 border-surface" />
              )}
            </div>
            <div className="flex-1 min-w-0">
              <div className="flex justify-between items-center">
                <span className="font-semibold text-ink text-sm truncate">{user.name}</span>
                <span className="text-[11px] text-muted shrink-0 ml-2">{chat.lastMessageTime}</span>
              </div>
              <p className="text-xs text-muted truncate mt-0.5">{chat.lastMessage ?? t.chats.noMessages}</p>
              {rating.count > 0 && (
                <p className="text-[10px] text-primary mt-0.5">★ {rating.average.toFixed(1)}</p>
              )}
            </div>
            {chat.unread > 0 && (
              <span className="bg-accent text-white text-xs font-bold rounded-full min-w-5 h-5 px-1.5 flex items-center justify-center">
                {chat.unread}
              </span>
            )}
          </button>
        )
      })}
    </div>
  )
}