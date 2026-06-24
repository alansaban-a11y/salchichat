import { useI18n } from '../i18n/I18nContext'
import { Modal } from './Modal'
import { Button } from './Button'

interface LegalModalProps {
  type: 'privacy' | 'terms'
  onClose: () => void
}

export function LegalModal({ type, onClose }: LegalModalProps) {
  const { t } = useI18n()
  const doc = type === 'privacy' ? t.legal.privacy : t.legal.terms

  return (
    <Modal onClose={onClose} className="max-w-lg max-h-[85vh] overflow-y-auto">
      <h2 className="text-lg font-extrabold text-ink mb-1">{doc.title}</h2>
      <p className="text-[10px] text-muted mb-4">{doc.updated}</p>
      <div className="space-y-3 text-sm text-ink-secondary leading-relaxed">
        {doc.sections.map((s, i) => (
          <div key={i}>
            <h3 className="font-bold text-ink text-xs mb-1">{s.heading}</h3>
            <p>{s.body}</p>
          </div>
        ))}
      </div>
      <Button fullWidth className="mt-5" onClick={onClose}>{t.actions.close}</Button>
    </Modal>
  )
}