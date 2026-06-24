import { useMemo } from 'react'
import { Play, Film } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import { dedupeShortsByVideoUrl, type VibeShort } from '../data/shortsData'
import { LazyShortVideo } from './LazyShortVideo'

interface ShortsCarouselProps {
  title: string
  icon?: string
  shorts: VibeShort[]
  highlighted?: boolean
  onShortClick: (short: VibeShort) => void
}

export function ShortsCarousel({ title, icon, shorts, highlighted, onShortClick }: ShortsCarouselProps) {
  const { t } = useI18n()
  const uniqueShorts = useMemo(
    () => dedupeShortsByVideoUrl(shorts).filter(s => s.videoUrl),
    [shorts],
  )

  if (uniqueShorts.length === 0) return null

  return (
    <section className={`mb-6 animate-slide-up ${highlighted ? 'rounded-3xl p-4 -mx-1 bg-purple-surface/80 border border-accent-pink/15 card-shadow' : ''}`}>
      <div className="flex items-center justify-between mb-3.5">
        <h3 className="text-sm font-bold text-ink flex items-center gap-2 tracking-tight">
          <span className="flex items-center justify-center w-7 h-7 rounded-lg bg-primary-light text-primary">
            {icon ? <span className="text-sm">{icon}</span> : <Film size={14} strokeWidth={2.5} />}
          </span>
          {title}
        </h3>
        <span className="text-xs text-muted font-semibold tabular-nums">
          {uniqueShorts.length} {t.shorts.videos}
        </span>
      </div>
      <div className="flex gap-3.5 app-scroll-x pb-1 -mx-1 px-1">
        {uniqueShorts.map(short => (
          <button
            key={short.id}
            type="button"
            onClick={() => onShortClick(short)}
            className="relative shrink-0 w-[148px] group"
            aria-label={short.title}
          >
            <div className="salchi-ring-subtle group-hover:salchi-ring transition-all duration-300">
              <div
                className="relative w-full aspect-[9/16] rounded-2xl overflow-hidden bg-ink group-hover:scale-[1.02] transition-transform duration-300 card-shadow"
                style={{ background: short.gradient }}
              >
                {short.videoUrl && (
                  <LazyShortVideo
                    src={short.videoUrl}
                    className="absolute inset-0 w-full h-full object-cover"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                  <div className="w-11 h-11 rounded-full salchi-gradient flex items-center justify-center shadow-lg">
                    <Play size={20} className="text-white ml-0.5" fill="white" />
                  </div>
                </div>
                <div className="absolute top-2.5 left-2.5">
                  <span className="text-[9px] font-bold px-2 py-0.5 rounded-md bg-black/40 backdrop-blur-sm text-white/95 tracking-wide">
                    SHORT
                  </span>
                </div>
                {short.dogLabel && (
                  <p className="absolute bottom-16 left-2.5 right-2.5 text-[10px] font-semibold text-white/90 truncate text-left">
                    {short.dogLabel}
                  </p>
                )}
                <p className="absolute bottom-10 left-2.5 right-2.5 text-[11px] font-bold text-white leading-tight line-clamp-2 text-left">
                  {short.title}
                </p>
                <div className="absolute bottom-2.5 left-2.5 right-2.5 text-left">
                  <p className="text-[10px] font-medium text-white/90 truncate">{short.username}</p>
                  <p className="text-[9px] text-white/55 tabular-nums">{short.views} {t.shorts.views}</p>
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  )
}