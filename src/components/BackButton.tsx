import { ArrowLeft } from 'lucide-react'
import { useI18n } from '../i18n/I18nContext'

interface BackButtonProps {
  onClick: () => void
  label?: string
  className?: string
}

export function BackButton({ onClick, label, className = '' }: BackButtonProps) {
  const { t } = useI18n()

  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label ?? t.actions.back}
      className={`flex items-center gap-1.5 p-2 -ml-1 text-primary bg-surface border border-border/60 hover:bg-primary-light hover:border-primary/25 rounded-xl transition-all shrink-0 shadow-sm ${className}`}
    >
      <ArrowLeft size={20} />
      {label && <span className="text-sm font-semibold pr-1">{label}</span>}
    </button>
  )
}