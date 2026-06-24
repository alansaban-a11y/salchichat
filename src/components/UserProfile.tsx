import { useState, useEffect } from 'react'
import type { User, Rating } from '../types'
import { useI18n } from '../i18n/I18nContext'
import { BackButton } from './BackButton'
import { Button } from './Button'
import { Modal } from './Modal'
import { formatDogSex, formatDogSize } from '../utils/dogFormat'
import { PersonCard } from './PersonCard'

interface UserProfileProps {
  user: User
  rating: { average: number; count: number }
  myRating?: { score: number; comment?: string }
  ratings: Rating[]
  getUserName: (id: string) => string
  isContact: boolean
  isMe?: boolean
  variant?: 'modal' | 'panel'
  panelTitle?: string
  onClose: () => void
  onAddContact: () => void
  onRemoveContact: () => void
  onStartChat: () => void
  onRate: (score: number, comment?: string) => void
}

function renderStars(avg: number) {
  const full = Math.floor(avg)
  const half = avg - full >= 0.3
  return '★'.repeat(full) + (half ? '☆' : '') + '☆'.repeat(Math.max(0, 5 - full - (half ? 1 : 0)))
}

function UserProfileContent({
  user, rating, myRating, ratings, getUserName, isContact, isMe,
  onAddContact, onRemoveContact, onStartChat, onRate, expanded,
}: Omit<UserProfileProps, 'variant' | 'onClose'> & { expanded?: boolean }) {
  const { t } = useI18n()
  const [comment, setComment] = useState(myRating?.comment ?? '')
  const [pendingScore, setPendingScore] = useState(myRating?.score ?? 0)
  const comments = ratings.filter(r => r.toUserId === user.id && r.comment)
  const hasRating = rating.count > 0
  const avg = hasRating ? rating.average : 0
  const { dog } = user

  useEffect(() => {
    setComment(myRating?.comment ?? '')
    setPendingScore(myRating?.score ?? 0)
  }, [myRating, user.id])

  const submitRating = () => {
    if (pendingScore >= 1) onRate(pendingScore, comment)
  }

  if (expanded) {
    return (
      <div className="max-w-2xl mx-auto w-full flex flex-col gap-5">
        <div className="flex flex-col sm:flex-row gap-6 items-start">
          <div className="relative shrink-0 mx-auto sm:mx-0 ig-ring">
            <div className="w-28 h-28 rounded-full flex items-center justify-center text-5xl bg-surface">
              {user.avatar}
            </div>
            {user.online && (
              <span className="absolute bottom-1 right-1 w-4 h-4 bg-primary rounded-full border-2 border-surface" />
            )}
          </div>
          <div className="flex-1 text-center sm:text-left min-w-0">
            <h2 className="text-2xl font-extrabold text-ink">{user.name} {user.countryFlag}</h2>
            <p className="text-sm text-muted mt-1">{user.city}, {user.country} · {user.region}</p>
            <p className="text-xs text-primary mt-1">{user.online ? t.status.activeNow : user.lastSeen ?? t.status.offline}</p>
            <div className="flex flex-wrap gap-2 justify-center sm:justify-start mt-3">
              {hasRating ? (
                <>
                  <span className="text-star text-lg tracking-wide">{renderStars(avg)}</span>
                  <span className="text-ink font-extrabold">{avg.toFixed(1)}</span>
                  <span className="text-muted text-sm">({rating.count} {t.cards.reviews})</span>
                </>
              ) : (
                <span className="text-muted text-sm">{t.cards.noReviews}</span>
              )}
              <span className="bg-primary-light text-primary text-[10px] font-extrabold px-2 py-0.5 rounded-full uppercase">{t.cards.verified}</span>
            </div>
            {!isMe && (
              <div className="flex gap-2 mt-4">
                {!isContact ? (
                  <Button size="lg" onClick={onAddContact}>🐶 {t.actions.bark}</Button>
                ) : (
                  <Button size="lg" variant="disabled" disabled>{t.actions.inGang}</Button>
                )}
                <Button size="lg" variant="secondary" onClick={onStartChat}>{t.actions.chat}</Button>
              </div>
            )}
          </div>
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 card-shadow">
          <p className="text-xs text-primary font-bold mb-3">🌭 {dog.name}</p>
          <div className="flex items-center gap-4 mb-3">
            <div className="w-24 h-24 rounded-xl bg-primary-light flex items-center justify-center text-5xl border border-primary/15 shrink-0">
              {dog.avatar}
            </div>
            <div className="text-sm text-ink-secondary space-y-1">
              <p><span className="font-semibold text-ink">{t.dog.size}:</span> {formatDogSize(dog.size, t.dog)} · {dog.color}</p>
              <p><span className="font-semibold text-ink">{t.dog.age}:</span> {dog.age} {t.dog.years} · {dog.weight} kg</p>
              <p><span className="font-semibold text-ink">{t.dog.sex}:</span> {formatDogSex(dog.sex, t.dog)} · {dog.vaccinated ? t.dog.vaccinated : t.dog.pending}</p>
            </div>
          </div>
          {dog.healthNotes && (
            <div className="flex flex-wrap gap-1.5 mb-3">
              {dog.healthNotes.map(n => (
                <span key={n} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald/10 text-emerald">{n}</span>
              ))}
            </div>
          )}
          {dog.gallery && (
            <div className="flex gap-2 flex-wrap">
              {dog.gallery.map((g, i) => (
                <div key={i} className="w-14 h-14 rounded-lg bg-app-secondary flex items-center justify-center text-2xl border border-border">{g}</div>
              ))}
            </div>
          )}
        </div>

        <div className="bg-surface border border-border rounded-2xl p-4 card-shadow">
          <p className="text-xs text-primary font-bold mb-2">{t.userProfile.ownerBio}</p>
          <p className="text-sm text-ink-secondary leading-relaxed">{user.bio}</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="bg-surface border border-border rounded-2xl p-4 card-shadow">
            <p className="text-xs text-primary font-bold mb-2">{t.userProfile.interests}</p>
            <div className="flex flex-wrap gap-1.5">
              {user.interests.map(tag => (
                <span key={tag} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-primary-light text-primary">
                  {tag}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-surface border border-border rounded-2xl p-4 card-shadow">
            <p className="text-xs text-primary font-bold mb-2">{t.userProfile.languages}</p>
            <div className="flex flex-wrap gap-1.5">
              {user.languages.map(lang => (
                <span key={lang} className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-app-secondary text-ink border border-border">
                  {lang}
                </span>
              ))}
            </div>
          </div>
        </div>

        {!isMe && (
          <div className="bg-surface border border-border rounded-2xl p-4 card-shadow">
            <p className="text-xs text-primary font-bold mb-3">{t.userProfile.rateTitle}</p>
            <div className="flex gap-2 mb-3">
              {[1, 2, 3, 4, 5].map(s => (
                <button key={s} type="button" onClick={() => setPendingScore(s)} className="text-2xl text-star hover:scale-110 transition-transform" aria-label={`${s}`}>
                  {s <= pendingScore ? '★' : '☆'}
                </button>
              ))}
            </div>
            <input
              value={comment}
              onChange={e => setComment(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && pendingScore >= 1 && submitRating()}
              placeholder={t.userProfile.commentPlaceholder}
              className="w-full bg-app-secondary border border-border rounded-xl px-4 py-2.5 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 mb-3"
            />
            <Button fullWidth onClick={submitRating} disabled={pendingScore < 1}>
              {myRating ? t.userProfile.updateRating : t.userProfile.submitRating}
            </Button>
          </div>
        )}

        {comments.length > 0 && (
          <div className="space-y-2.5">
            <p className="text-xs text-primary font-bold">{t.userProfile.communityReviews}</p>
            {comments.slice(0, 5).map((r, i) => (
              <div key={`${r.fromUserId}-${i}`} className="bg-surface border border-border rounded-xl p-3.5 card-shadow">
                <p className="text-ink font-semibold text-sm">{getUserName(r.fromUserId)} · <span className="text-star">{'★'.repeat(r.score)}</span></p>
                <p className="text-muted text-sm mt-1.5 leading-relaxed">{r.comment}</p>
              </div>
            ))}
          </div>
        )}

        {isContact && !isMe && (
          <Button variant="destructive" fullWidth onClick={onRemoveContact}>
            {t.userProfile.removeFromGang}
          </Button>
        )}
      </div>
    )
  }

  return (
    <>
      <PersonCard user={user} rating={rating} isContact={isContact} onAddContact={onAddContact} onChat={onStartChat} onView={() => {}} hideActions={!!isMe} />
      {!isMe && (
        <div className="mt-4 bg-app-secondary border border-border rounded-xl p-3">
          <p className="text-xs text-primary font-bold mb-2">{t.userProfile.rateTitle}</p>
          <div className="flex gap-2 mb-2">
            {[1, 2, 3, 4, 5].map(s => (
              <button key={s} type="button" onClick={() => setPendingScore(s)} className="text-xl text-star hover:scale-110 transition-transform" aria-label={`${s}`}>
                {s <= pendingScore ? '★' : '☆'}
              </button>
            ))}
          </div>
          <input
            value={comment}
            onChange={e => setComment(e.target.value)}
            placeholder={t.userProfile.commentPlaceholder}
            className="w-full bg-surface border border-border rounded-lg px-3 py-2 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 mb-2"
          />
          <Button size="sm" fullWidth onClick={submitRating} disabled={pendingScore < 1}>
            {myRating ? t.userProfile.updateRating : t.userProfile.submitRating}
          </Button>
        </div>
      )}
      {comments.length > 0 && (
        <div className="mt-4 space-y-2">
          <p className="text-xs text-primary font-bold">{t.userProfile.reviewsShort}</p>
          {comments.slice(0, 3).map((r, i) => (
            <div key={`${r.fromUserId}-${i}`} className="bg-app-secondary border border-border rounded-lg p-2.5 text-sm">
              <p className="text-ink font-medium text-xs">{getUserName(r.fromUserId)} · <span className="text-star">{'★'.repeat(r.score)}</span></p>
              <p className="text-muted mt-1">{r.comment}</p>
            </div>
          ))}
        </div>
      )}
      {isContact && !isMe && (
        <Button variant="destructive" fullWidth onClick={onRemoveContact} className="mt-4">{t.userProfile.removeFromGang}</Button>
      )}
    </>
  )
}

export function UserProfile({
  user, rating, myRating, ratings, getUserName, isContact, isMe,
  variant = 'modal', panelTitle, onClose, onAddContact, onRemoveContact, onStartChat, onRate,
}: UserProfileProps) {
  const { t } = useI18n()

  useEffect(() => {
    if (variant !== 'modal') return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, variant])

  const contentProps = {
    user, rating, myRating, ratings, getUserName, isContact, isMe,
    onAddContact, onRemoveContact,
    onStartChat: () => { onStartChat(); if (variant === 'modal') onClose() },
    onRate,
  }

  if (variant === 'panel') {
    return (
      <div className="flex-1 flex flex-col min-h-0 bg-app">
        <header className="flex items-center gap-3 px-4 lg:px-7 py-3 lg:py-4 border-b border-border bg-surface shrink-0">
          <BackButton onClick={onClose} label={t.actions.back} />
          <h2 className="text-ink font-bold text-base lg:text-lg truncate">{panelTitle ?? t.userProfile.title}</h2>
        </header>
        <div className="flex-1 app-scroll px-4 lg:px-7 py-4 lg:py-6 min-h-0">
          <UserProfileContent {...contentProps} expanded />
        </div>
      </div>
    )
  }

  return (
    <Modal onClose={onClose} className="max-w-lg max-h-[90vh] overflow-y-auto">
      <div className="flex items-center gap-2 p-4 border-b border-border sticky top-0 bg-surface z-10">
        <BackButton onClick={onClose} label={t.actions.back} />
        <h2 className="text-ink font-bold">{t.userProfile.title}</h2>
      </div>
      <div className="p-4">
        <UserProfileContent {...contentProps} expanded />
      </div>
    </Modal>
  )
}