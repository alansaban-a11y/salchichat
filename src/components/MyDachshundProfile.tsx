import { useState, type ReactNode } from 'react'
import type { DachshundInfo, DachshundColor, DachshundSize, DachshundSex, User } from '../types'
import { formatDogSex, formatDogSize } from '../utils/dogFormat'
import { useI18n } from '../i18n/I18nContext'
import { Badge } from './ui/Badge'
import { Button } from './Button'
import { Crown } from 'lucide-react'

interface MyDachshundProfileProps {
  profile: User
  isPremium: boolean
  onUpdateDog: (dog: Partial<DachshundInfo>) => void
  onRecordVideo: () => void
  onUpgrade: () => void
}

const SIZES: DachshundSize[] = ['mini', 'standard', 'kaninchen']
const COLORS: DachshundColor[] = ['rojo', 'negro', 'chocolate', 'dapple', 'arlequin', 'crema', 'atigrado']
const SEXES: DachshundSex[] = ['macho', 'hembra']
const AVATARS = ['🌭', '🐶', '🦴', '🥨', '🍫', '🖤', '🥟', '🐕']

export function MyDachshundProfile({ profile, isPremium, onUpdateDog, onRecordVideo, onUpgrade }: MyDachshundProfileProps) {
  const { t } = useI18n()
  const { dog } = profile
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState(dog)

  const handleSave = () => {
    onUpdateDog(draft)
    setEditing(false)
  }

  return (
    <div className="space-y-4">
      <div className="relative overflow-hidden rounded-3xl salchi-gradient p-5 text-white">
        <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="relative flex items-center gap-4">
          <button
            type="button"
            onClick={() => editing && setDraft(d => ({ ...d, avatar: AVATARS[(AVATARS.indexOf(d.avatar) + 1) % AVATARS.length] }))}
            className="w-20 h-20 rounded-2xl bg-white/20 flex items-center justify-center text-5xl border-2 border-white/30"
          >
            {editing ? draft.avatar : dog.avatar}
          </button>
          <div className="flex-1 min-w-0">
            {editing ? (
              <input
                value={draft.name}
                onChange={e => setDraft(d => ({ ...d, name: e.target.value }))}
                className="bg-white/20 border border-white/30 rounded-lg px-3 py-1 text-white font-bold text-lg w-full outline-none"
              />
            ) : (
              <h2 className="text-xl font-bold truncate">{dog.name}</h2>
            )}
            <p className="text-sm text-white/80 mt-0.5">{profile.name} · {profile.city}</p>
            <div className="flex gap-1.5 mt-2 flex-wrap">
              {isPremium && <Badge variant="premium" className="!bg-white/20 !text-white !border-white/30">👑 Premium</Badge>}
              <Badge variant="success" className="!bg-white/20 !text-white !border-white/30">
                {dog.vaccinated ? '✅ Vacunado' : '⚠️ Pendiente'}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={onRecordVideo}
        className="w-full flex items-center justify-center gap-3 py-5 px-6 bg-accent text-white font-bold text-base rounded-2xl shadow-[0_8px_32px_rgba(196,75,63,0.35)] hover:brightness-110 active:scale-[0.98] transition-all"
      >
        <span className="text-2xl">🎬</span>
        <span>{t.actions.recordShort}</span>
      </button>

      <div className="bg-surface border border-border rounded-2xl p-4 card-shadow space-y-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-bold text-primary uppercase tracking-wider">Ficha de mi salchicha</p>
          <Button size="xs" variant={editing ? 'primary' : 'pill'} onClick={() => editing ? handleSave() : (setDraft(dog), setEditing(true))}>
            {editing ? t.profile.save : t.profile.edit}
          </Button>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <Field label={t.dog.size} editing={editing}>
            {editing ? (
              <select value={draft.size} onChange={e => setDraft(d => ({ ...d, size: e.target.value as DachshundSize }))} className="field-input">
                {SIZES.map(s => <option key={s} value={s}>{formatDogSize(s, t.dog)}</option>)}
              </select>
            ) : formatDogSize(dog.size, t.dog)}
          </Field>
          <Field label={t.dog.color} editing={editing}>
            {editing ? (
              <select value={draft.color} onChange={e => setDraft(d => ({ ...d, color: e.target.value as DachshundColor }))} className="field-input">
                {COLORS.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            ) : dog.color}
          </Field>
          <Field label={t.dog.age} editing={editing}>
            {editing ? (
              <input type="number" min={0} max={20} value={draft.age} onChange={e => setDraft(d => ({ ...d, age: +e.target.value }))} className="field-input" />
            ) : `${dog.age} ${t.dog.years}`}
          </Field>
          <Field label="Peso" editing={editing}>
            {editing ? (
              <input type="number" step={0.1} value={draft.weight} onChange={e => setDraft(d => ({ ...d, weight: +e.target.value }))} className="field-input" />
            ) : `${dog.weight} kg`}
          </Field>
          <Field label={t.dog.sex} editing={editing}>
            {editing ? (
              <select value={draft.sex} onChange={e => setDraft(d => ({ ...d, sex: e.target.value as DachshundSex }))} className="field-input">
                {SEXES.map(s => <option key={s} value={s}>{formatDogSex(s, t.dog)}</option>)}
              </select>
            ) : formatDogSex(dog.sex, t.dog)}
          </Field>
          <Field label="Vacunas" editing={editing}>
            {editing ? (
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={draft.vaccinated} onChange={e => setDraft(d => ({ ...d, vaccinated: e.target.checked }))} />
                <span className="text-xs">{draft.vaccinated ? 'Al día' : 'Pendiente'}</span>
              </label>
            ) : (dog.vaccinated ? t.dog.vaccinated : t.dog.pending)}
          </Field>
        </div>

        {dog.gallery && dog.gallery.length > 0 && (
          <div>
            <p className="text-[10px] text-muted font-bold mb-2">{t.profile.gallery} {dog.name}</p>
            <div className="flex gap-2 flex-wrap">
              {dog.gallery.map((g, i) => (
                <div key={i} className="w-14 h-14 rounded-xl bg-app-secondary flex items-center justify-center text-2xl border border-border">{g}</div>
              ))}
            </div>
          </div>
        )}
      </div>

      {!isPremium && (
        <button
          type="button"
          onClick={onUpgrade}
          className="w-full flex items-center gap-3 p-4 rounded-2xl border-2 border-dashed border-amber-300 bg-amber-50/50 hover:bg-amber-50 transition-colors text-left"
        >
          <Crown size={20} className="text-amber-600 shrink-0" />
          <div>
            <p className="text-sm font-bold text-amber-900">Desbloqueá insignia Premium</p>
            <p className="text-xs text-amber-700">Chat privado, mapa y más por $4.99/mes</p>
          </div>
        </button>
      )}
    </div>
  )
}

function Field({ label, editing, children }: { label: string; editing: boolean; children: ReactNode }) {
  return (
    <div>
      <p className="text-[10px] text-muted font-bold mb-0.5">{label}</p>
      <div className={editing ? '' : 'font-semibold text-ink'}>{children}</div>
    </div>
  )
}