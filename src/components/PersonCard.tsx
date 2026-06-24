import { MessageCircle, UserPlus } from 'lucide-react'
import type { User } from '../types'
import { useI18n } from '../i18n/I18nContext'
import { formatDogSex, formatDogSize } from '../utils/dogFormat'
import { Button } from './Button'

interface PersonCardProps {
  user: User
  rating: { average: number; count: number }
  isContact: boolean
  onAddContact: () => void
  onChat: () => void
  onView: () => void
  connectedText?: string
  faded?: boolean
  hideActions?: boolean
}

function renderStars(avg: number) {
  const full = Math.floor(avg)
  const half = avg - full >= 0.3
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(Math.max(0, 5 - full - (half ? 1 : 0)))
}

export function PersonCard({ user, rating, isContact, onAddContact, onChat, onView, connectedText, faded, hideActions }: PersonCardProps) {
  const { t } = useI18n()
  const hasRating = rating.count > 0
  const { dog } = user

  return (
    <div className={`bg-surface border border-border/70 rounded-2xl p-4 card-shadow card-hover transition-all ${faded ? 'opacity-85' : ''}`}>
      <button type="button" onClick={onView} className="w-full text-left">
        <div className="flex gap-3 items-start mb-3">
          <div className="relative shrink-0 salchi-ring-subtle">
            <div className="w-12 h-12 rounded-full flex items-center justify-center text-[22px] bg-surface">
              {user.avatar}
            </div>
            {user.online && (
              <span className="absolute bottom-0.5 right-0.5 w-[11px] h-[11px] bg-emerald rounded-full border-2 border-surface" />
            )}
          </div>
          <div>
            <h3 className="text-sm font-bold text-ink tracking-tight">{user.name} {user.countryFlag}</h3>
            <p className="text-xs text-muted font-medium">
              {user.city} · {user.online ? t.status.online : user.lastSeen ?? t.status.offline}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-3 p-3 rounded-xl bg-primary-light/50 border border-border/40">
          <span className="text-2xl">{dog.avatar}</span>
          <div>
            <p className="text-sm font-bold text-ink">{dog.name}</p>
            <p className="text-xs text-muted">{formatDogSize(dog.size, t.dog)} · {dog.color} · {dog.age}a · {formatDogSex(dog.sex, t.dog)}</p>
          </div>
        </div>

        <div className="flex flex-wrap gap-1.5 mb-2.5">
          {user.interests.slice(0, 3).map(tag => (
            <span key={tag} className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-primary-light/70 text-primary">
              {tag}
            </span>
          ))}
        </div>
        <div className="flex items-center gap-2 text-xs mb-2">
          {hasRating ? (
            <>
              <span className="text-star tracking-wide">{renderStars(rating.average)}</span>
              <span className="text-ink font-bold">{rating.average.toFixed(1)}</span>
              <span className="text-muted">({rating.count})</span>
            </>
          ) : (
            <span className="text-muted">{t.cards.noReviews}</span>
          )}
          <span className="bg-emerald/10 text-emerald text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wide">
            {t.cards.verified}
          </span>
        </div>
      </button>
      {!hideActions && (
        <>
          <div className="flex gap-2 mb-1.5">
            {!isContact ? (
              <Button size="sm" fullWidth onClick={e => { e.stopPropagation(); onAddContact() }}>
                <UserPlus size={14} strokeWidth={2.5} />
                {t.actions.bark}
              </Button>
            ) : (
              <Button size="sm" fullWidth variant="disabled" disabled>{t.actions.inGang}</Button>
            )}
            <Button size="sm" variant="secondary" fullWidth onClick={e => { e.stopPropagation(); onChat() }}>
              <MessageCircle size={14} strokeWidth={2.5} />
              {t.actions.chat}
            </Button>
          </div>
          {connectedText && <p className="text-xs text-nav-muted">{connectedText}</p>}
        </>
      )}
    </div>
  )
}