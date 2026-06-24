import { MessageCircle, UserPlus, Film } from 'lucide-react'
import type { User } from '../types'
import { useI18n } from '../i18n/I18nContext'
import { formatDogSex, formatDogSize } from '../utils/dogFormat'
import { Button } from './Button'

interface UserGridCardProps {
  user: User
  rating: { average: number; count: number }
  match: number
  isContact: boolean
  hasShorts?: boolean
  onAddContact: () => void
  onStartChat: () => void
  onView: () => void
  onViewShorts?: () => void
}

function renderStars(avg: number) {
  const full = Math.floor(avg)
  const half = avg - full >= 0.3
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(Math.max(0, 5 - full - (half ? 1 : 0)))
}

export function UserGridCard({ user, rating, match, isContact, hasShorts, onAddContact, onStartChat, onView, onViewShorts }: UserGridCardProps) {
  const { t } = useI18n()
  const hasRating = rating.count > 0
  const avg = hasRating ? rating.average : 0
  const count = rating.count
  const { dog } = user

  return (
    <article className="bg-surface border border-border/70 rounded-3xl p-5 card-elevated card-hover group">
      <button type="button" onClick={onView} className="w-full text-left">
        <div className="flex gap-3.5 items-start mb-4">
          <div className="relative shrink-0 salchi-ring-subtle group-hover:salchi-ring transition-all duration-300">
            <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl bg-surface">
              {user.avatar}
            </div>
            {user.online && (
              <span className="absolute bottom-0.5 right-0.5 w-3.5 h-3.5 bg-emerald rounded-full border-[2.5px] border-surface shadow-sm" />
            )}
          </div>
          <div className="flex-1 min-w-0 pt-0.5">
            <h3 className="text-[15px] font-bold text-ink tracking-tight truncate">
              {user.name} <span className="font-normal">{user.countryFlag}</span>
            </h3>
            <p className="text-xs text-muted mt-0.5 font-medium">
              {user.city} · {user.online ? t.status.online : user.lastSeen ?? t.status.offline}
            </p>
          </div>
          <div className="shrink-0 salchi-gradient text-white text-[10px] font-bold px-2.5 py-1 rounded-full tabular-nums shadow-sm">
            {match}%
          </div>
        </div>

        <div className="relative mb-4 rounded-2xl bg-gradient-to-br from-primary-light/80 to-app-secondary border border-border/50 p-3.5 flex items-center gap-3.5">
          <div className="w-[72px] h-[72px] rounded-2xl bg-surface border border-border/60 flex items-center justify-center text-4xl shrink-0 shadow-sm">
            {dog.avatar}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-[15px] font-extrabold text-ink tracking-tight">{dog.name}</p>
            <p className="text-xs text-ink-secondary mt-1 font-medium">
              {formatDogSize(dog.size, t.dog)} · {dog.color} · {dog.age}a · {dog.weight}kg
            </p>
            <p className="text-xs text-muted mt-0.5">
              {formatDogSex(dog.sex, t.dog)} · {dog.vaccinated ? t.cards.vaccinated : t.cards.notVaccinated}
            </p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-3">
          {user.interests.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs font-semibold px-2.5 py-1 rounded-full bg-primary-light/70 text-primary border border-primary/10">
              {tag}
            </span>
          ))}
        </div>

        <div className="flex items-center gap-2 text-xs mb-3">
          {hasRating ? (
            <>
              <span className="text-star tracking-wide text-sm">{renderStars(avg)}</span>
              <span className="text-ink font-bold">{avg.toFixed(1)}</span>
              <span className="text-muted">({count})</span>
            </>
          ) : (
            <span className="text-muted text-xs">{t.cards.noReviews}</span>
          )}
          <span className="text-muted text-[10px] font-medium ml-auto">{match}% {t.cards.compat}</span>
        </div>

        <p className="text-sm text-ink-secondary leading-relaxed line-clamp-2">{user.bio}</p>
      </button>

      {hasShorts && (
        <button
          type="button"
          onClick={e => { e.stopPropagation(); onViewShorts?.() }}
          className="mt-4 w-full flex items-center gap-3 px-3.5 py-2.5 rounded-2xl bg-purple-surface border border-accent-pink/15 hover:border-primary/25 hover:bg-primary-light/30 transition-all group/shorts"
        >
          <div className="flex items-center justify-center w-9 h-9 rounded-xl salchi-gradient shrink-0">
            <Film size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="text-xs font-semibold text-ink-secondary group-hover/shorts:text-primary transition-colors">
            {t.actions.viewShorts} · {dog.name}
          </span>
        </button>
      )}

      <div className="flex gap-2.5 mt-4">
        {!isContact ? (
          <Button size="sm" fullWidth onClick={e => { e.stopPropagation(); onAddContact() }}>
            <UserPlus size={14} strokeWidth={2.5} />
            {t.actions.bark}
          </Button>
        ) : (
          <Button size="sm" fullWidth variant="disabled" disabled>{t.actions.inGang}</Button>
        )}
        <Button size="sm" variant="secondary" fullWidth onClick={e => { e.stopPropagation(); onStartChat() }}>
          <MessageCircle size={14} strokeWidth={2.5} />
          {t.actions.chat}
        </Button>
      </div>
    </article>
  )
}