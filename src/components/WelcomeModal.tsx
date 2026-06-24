import { useState } from 'react'
import { useI18n } from '../i18n/I18nContext'
import { Button } from './Button'
import { Modal } from './Modal'
import { Logo } from './Logo'

const STORAGE_KEY = 'salchichat-welcomed'

interface WelcomeModalProps {
  onShare?: () => void
}

export function WelcomeModal({ onShare }: WelcomeModalProps) {
  const { t } = useI18n()
  const [open, setOpen] = useState(() => {
    try { return !localStorage.getItem(STORAGE_KEY) } catch { return false }
  })

  const dismiss = () => {
    try { localStorage.setItem(STORAGE_KEY, '1') } catch { /* ignore */ }
    setOpen(false)
  }

  if (!open) return null

  return (
    <Modal onClose={dismiss} className="max-w-md">
      <div className="text-center">
        <div className="flex justify-center mb-4">
          <Logo size="lg" showTagline />
        </div>
        <h2 className="text-xl font-extrabold text-ink mb-2">{t.welcome.title}</h2>
        <p className="text-sm text-muted leading-relaxed mb-5">{t.welcome.subtitle}</p>
        <ul className="text-left text-sm text-ink-secondary space-y-2.5 mb-6">
          {t.welcome.features.map((f, i) => (
            <li key={i} className="flex gap-2">
              <span className="shrink-0">{f.icon}</span>
              <span>{f.text}</span>
            </li>
          ))}
        </ul>
        <div className="flex flex-col gap-2">
          <Button fullWidth size="lg" onClick={dismiss}>{t.welcome.cta}</Button>
          {onShare && (
            <Button fullWidth variant="secondary" onClick={() => { onShare(); dismiss() }}>
              {t.welcome.share}
            </Button>
          )}
        </div>
        <p className="text-[10px] text-muted mt-4">{t.welcome.demoNote}</p>
      </div>
    </Modal>
  )
}