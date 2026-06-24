import { useEffect } from 'react'
import { Play, X } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import { CURRENT_USER_ID } from '../data/mockData'
import type { VibeShort } from '../data/shortsData'
import { Button } from './Button'
import { Modal } from './Modal'

interface ShortViewerProps {
  short: VibeShort
  onClose: () => void
  onLike?: () => void
  onViewAuthor?: () => void
}

export function ShortViewer({ short, onClose, onLike, onViewAuthor }: ShortViewerProps) {
  const { t } = useI18n()

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <Modal onClose={onClose} className="max-w-[340px] p-0 overflow-hidden">
      <div className="relative bg-ink">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-3 right-3 z-10 p-1.5 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
          aria-label={t.actions.close}
        >
          <X size={18} />
        </button>
        <div className="relative w-full aspect-[9/16] overflow-hidden" style={{ background: short.gradient }}>
          {short.videoUrl ? (
            <video src={short.videoUrl} className="w-full h-full object-cover" controls autoPlay playsInline />
          ) : (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 p-6 text-center">
              <div className="w-16 h-16 rounded-full salchi-gradient flex items-center justify-center">
                <Play size={28} className="text-white ml-1" fill="white" />
              </div>
              <p className="text-white font-bold text-lg leading-snug">{short.title}</p>
              <p className="text-accent-cyan text-sm font-semibold">{short.username}</p>
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
          <div className="absolute bottom-0 left-0 right-0 p-4 pointer-events-none">
            {short.dogLabel && (
              <span className="inline-block text-[9px] font-bold px-2 py-0.5 rounded-full bg-black/50 text-white mb-1">
                🌭 {short.dogLabel}
              </span>
            )}
            <p className="text-white font-bold text-sm">{short.title}</p>
            <p className="text-white/80 text-xs mt-1">{short.username} · {short.views} {t.shorts.views}</p>
          </div>
        </div>
        <div className="p-4 flex flex-col gap-2 bg-ink">
          {onViewAuthor && short.userId !== CURRENT_USER_ID && (
            <Button variant="secondary" fullWidth onClick={onViewAuthor} className="!bg-white/10 !text-white !border-white/20">
              {t.actions.viewProfile} {short.username}
            </Button>
          )}
          <div className="flex gap-2">
            <Button variant="ghost" fullWidth onClick={onClose} className="!text-white/80 hover:!text-white hover:!bg-white/10">{t.actions.close}</Button>
            <Button variant="accent" fullWidth onClick={() => onLike?.()}>{t.actions.like}</Button>
          </div>
        </div>
      </div>
    </Modal>
  )
}