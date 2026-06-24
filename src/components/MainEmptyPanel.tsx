import { Logo } from './Logo'
import { Button } from './Button'

interface MainEmptyPanelProps {
  title: string
  subtitle: string
  actionLabel?: string
  onAction?: () => void
}

export function MainEmptyPanel({ title, subtitle, actionLabel, onAction }: MainEmptyPanelProps) {
  return (
    <div className="flex-1 flex flex-col items-center justify-center p-10 bg-app text-center animate-slide-up">
      <div className="mb-8 p-6 rounded-3xl bg-surface card-elevated">
        <Logo size="lg" showTagline />
      </div>
      <h2 className="text-2xl font-extrabold text-ink mb-3 tracking-tight">{title}</h2>
      <p className="text-sm text-muted max-w-sm leading-relaxed font-medium">{subtitle}</p>
      {actionLabel && onAction && (
        <Button size="lg" className="mt-8" onClick={onAction}>{actionLabel}</Button>
      )}
    </div>
  )
}