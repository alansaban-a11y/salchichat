import { useState, useEffect } from 'react'
import type { User } from '../types'
import { interests as allInterests } from '../data/mockData'
import { worldLanguages } from '../data/languages'
import { getCountryByName } from '../data/countries'
import { matchesUserSearch } from '../utils/search'
import { useI18n } from '../i18n/I18nContext'
import { CountrySelector } from './CountrySelector'
import { Button } from './Button'
import { MyDachshundProfile } from './MyDachshundProfile'
import { NotificationPanel } from './NotificationPanel'
import type { PushNotification } from '../hooks/usePushNotifications'

interface ProfileViewProps {
  profile: User
  searchQuery?: string
  rating: { average: number; count: number }
  contactCount: number
  isPremium: boolean
  onUpdate: (updates: Partial<User>) => void
  onUpdateDog: (updates: Partial<User['dog']>) => void
  onAddInterest: (interest: string) => void
  onRemoveInterest: (interest: string) => void
  onAddLanguage: (language: string) => void
  onRemoveLanguage: (language: string) => void
  onSaved?: () => void
  onUpgrade: () => void
  onRecordVideo: () => void
  notifications: PushNotification[]
  unreadNotifications: number
  notificationPermission: 'default' | 'granted' | 'denied'
  onRequestNotifications: () => void
  onMarkNotificationRead: (id: string) => void
  onMarkAllNotificationsRead: () => void
}

export function ProfileView({
  profile, searchQuery = '', rating, contactCount, isPremium, onUpdate, onUpdateDog,
  onAddInterest, onRemoveInterest, onAddLanguage, onRemoveLanguage, onSaved,
  onUpgrade, onRecordVideo, notifications, unreadNotifications, notificationPermission,
  onRequestNotifications, onMarkNotificationRead, onMarkAllNotificationsRead,
}: ProfileViewProps) {
  const { t } = useI18n()
  const q = searchQuery.trim().toLowerCase()
  const tagMatches = (tag: string) => !q || tag.toLowerCase().includes(q)
  const [editing, setEditing] = useState(false)
  const [name, setName] = useState(profile.name)
  const [bio, setBio] = useState(profile.bio)
  const [city, setCity] = useState(profile.city)
  useEffect(() => {
    setName(profile.name)
    setBio(profile.bio)
    setCity(profile.city)
  }, [profile.name, profile.bio, profile.city])

  const available = allInterests.map(i => i.name).filter(i => !profile.interests.includes(i) && tagMatches(i))
  const availableLanguages = worldLanguages.map(l => l.name).filter(l => !profile.languages.includes(l) && tagMatches(l))
  const visibleInterests = profile.interests.filter(tagMatches)
  const visibleLanguages = profile.languages.filter(tagMatches)
  const profileMatches = !q || matchesUserSearch(profile, searchQuery)
  const cities = getCountryByName(profile.country)?.cities ?? [profile.city]

  const handleCountryChange = (c: { name: string; code: string; flag: string; region: string; cities: string[] }) => {
    const newCity = c.cities.includes(city) ? city : c.cities[0]
    setCity(newCity)
    onUpdate({ country: c.name, countryCode: c.code, countryFlag: c.flag, region: c.region, city: newCity })
  }

  const handleSave = () => {
    onUpdate({ name: name.trim() || profile.name, bio: bio.trim(), city })
    setEditing(false)
    onSaved?.()
  }

  if (!profileMatches) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-0">
        <p className="text-4xl mb-3">🔍</p>
        <p className="text-ink font-semibold text-sm">{t.profile.noResults}</p>
      </div>
    )
  }

  return (
    <div className="flex-1 app-scroll p-4 flex flex-col gap-3 min-h-0">
      <NotificationPanel
        notifications={notifications}
        unreadCount={unreadNotifications}
        permission={notificationPermission}
        onRequestPermission={onRequestNotifications}
        onMarkRead={onMarkNotificationRead}
        onMarkAllRead={onMarkAllNotificationsRead}
      />

      <MyDachshundProfile
        profile={profile}
        isPremium={isPremium}
        onUpdateDog={onUpdateDog}
        onRecordVideo={onRecordVideo}
        onUpgrade={onUpgrade}
      />

      <div className="text-center py-2">
        <div className="salchi-ring w-fit mx-auto mb-2">
          <div className="w-14 h-14 rounded-full flex items-center justify-center text-2xl bg-surface">
            {profile.avatar}
          </div>
        </div>
        {editing ? (
          <input value={name} onChange={e => setName(e.target.value)} className="bg-app-secondary border border-border rounded-lg px-3 py-1 text-ink text-center text-base font-bold w-full max-w-xs mx-auto outline-none focus:ring-2 focus:ring-primary/30" />
        ) : (
          <h2 className="text-base font-bold text-ink">{profile.name}</h2>
        )}
        <p className="text-xs text-muted mt-0.5">{profile.countryFlag} {profile.city}, {profile.country}</p>
      </div>

      <div className="grid grid-cols-3 gap-2">
        {[
          { v: rating.average > 0 ? rating.average.toFixed(1) : '—', l: t.profile.rating },
          { v: contactCount, l: t.profile.gang },
          { v: profile.interests.length, l: t.profile.interestsCount },
        ].map(s => (
          <div key={s.l} className="bg-surface border border-border rounded-xl p-3 text-center card-shadow">
            <p className="text-lg font-bold text-primary">{s.v}</p>
            <p className="text-[10px] text-muted">{s.l}</p>
          </div>
        ))}
      </div>

      <div className="bg-surface border border-border rounded-xl p-3 card-shadow">
        <CountrySelector value={profile.country} onChange={handleCountryChange} label={t.profile.yourCountry} variant="light" />
        {editing && (
          <div className="mt-3">
            <label className="block text-xs text-primary font-bold mb-1">{t.profile.city}</label>
            <select
              value={city}
              onChange={e => setCity(e.target.value)}
              className="w-full px-3 py-2 bg-app-secondary border border-border rounded-lg text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30"
            >
              {cities.map(c => <option key={c} value={c}>{c}</option>)}
            </select>
          </div>
        )}
      </div>

      <div className="bg-surface border border-border rounded-xl p-3 card-shadow">
        <p className="text-xs text-primary font-bold mb-2">{t.profile.ownerBio}</p>
        {editing ? (
          <textarea value={bio} onChange={e => setBio(e.target.value)} rows={3} className="w-full bg-app-secondary border border-border rounded-lg p-2 text-ink text-sm outline-none focus:ring-2 focus:ring-primary/30 resize-none" />
        ) : (
          <p className="text-sm text-ink-secondary leading-relaxed">{profile.bio}</p>
        )}
      </div>

      <div className="bg-surface border border-border rounded-xl p-3 card-shadow">
        <p className="text-xs text-primary font-bold mb-2">{t.profile.spokenLanguages}</p>
        <div className="flex flex-wrap gap-1.5">
          {visibleLanguages.map(l => {
            const meta = worldLanguages.find(w => w.name === l)
            return (
              <span key={l} className="text-[10px] font-semibold px-2 py-1 rounded-full bg-app-secondary text-ink border border-border flex items-center gap-1">
                {meta?.flag ?? '🗣️'} {l}
                <button type="button" onClick={() => onRemoveLanguage(l)} className="hover:text-accent" aria-label={l}>×</button>
              </span>
            )
          })}
          {availableLanguages.map(l => {
            const meta = worldLanguages.find(w => w.name === l)
            return (
              <Button key={l} size="xs" variant="pill" onClick={() => onAddLanguage(l)} className="!text-[10px]">
                + {meta?.flag ?? ''} {l}
              </Button>
            )
          })}
        </div>
      </div>

      <div className="bg-surface border border-border rounded-xl p-3 card-shadow">
        <p className="text-xs text-primary font-bold mb-2">{t.profile.interests}</p>
        <div className="flex flex-wrap gap-1.5">
          {visibleInterests.map(i => (
            <span key={i} className="text-[10px] font-semibold px-2 py-1 rounded-full bg-primary-light text-primary flex items-center gap-1">
              {i}
              <button type="button" onClick={() => onRemoveInterest(i)} className="hover:text-accent" aria-label={i}>×</button>
            </span>
          ))}
          {available.map(i => (
            <Button key={i} size="xs" variant="pill" onClick={() => onAddInterest(i)} className="!text-[10px]">+ {i}</Button>
          ))}
        </div>
      </div>

      <Button fullWidth onClick={() => editing ? handleSave() : setEditing(true)}>
        {editing ? t.profile.save : t.profile.edit}
      </Button>
    </div>
  )
}