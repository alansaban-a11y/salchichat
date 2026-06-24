import { useState } from 'react'
import { Share2 } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'
import { LegalModal } from './LegalModal'

interface AppFooterProps {
  onShare: () => void
  hiddenOnMobile?: boolean
}

export function AppFooter({ onShare, hiddenOnMobile }: AppFooterProps) {
  const { t } = useI18n()
  const [legal, setLegal] = useState<'privacy' | 'terms' | null>(null)

  return (
    <>
      <footer className={`shrink-0 px-5 py-2 border-t border-border-light/80 glass-surface flex items-center justify-between gap-2 flex-wrap max-lg:py-1.5 ${hiddenOnMobile ? 'max-lg:hidden' : ''}`}>
        <p className="text-[10px] text-muted leading-snug max-w-[55%] font-medium">{t.footer.tagline}</p>
        <div className="flex items-center gap-2.5 flex-wrap">
          <button
            type="button"
            onClick={onShare}
            className="inline-flex items-center gap-1 text-[10px] font-semibold text-primary hover:text-accent transition-colors"
          >
            <Share2 size={11} strokeWidth={2.5} />
            {t.footer.share}
          </button>
          <span className="text-border/60">·</span>
          <button type="button" onClick={() => setLegal('privacy')} className="text-[10px] text-muted hover:text-ink transition-colors font-medium">
            {t.footer.privacy}
          </button>
          <span className="text-border/60">·</span>
          <button type="button" onClick={() => setLegal('terms')} className="text-[10px] text-muted hover:text-ink transition-colors font-medium">
            {t.footer.terms}
          </button>
          <span className="text-[9px] font-bold text-primary/70 bg-primary-light px-2 py-0.5 rounded-full">v1.0</span>
        </div>
      </footer>
      {legal && <LegalModal type={legal} onClose={() => setLegal(null)} />}
    </>
  )
}