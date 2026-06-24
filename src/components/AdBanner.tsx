import { X } from 'lucide-react'
import { useState } from 'react'

interface AdBannerProps {
  onUpgrade: () => void
}

export function AdBanner({ onUpgrade }: AdBannerProps) {
  const [dismissed, setDismissed] = useState(false)
  if (dismissed) return null

  return (
    <div className="mx-5 lg:mx-8 mb-3 flex items-center gap-3 px-4 py-3 bg-app-secondary border border-border rounded-2xl relative">
      <span className="text-xs font-bold text-muted uppercase shrink-0">Anuncio</span>
      <p className="text-xs text-ink-secondary flex-1">
        🦴 Cama ortopédica para salchichas — <span className="font-semibold text-primary">20% off</span>
      </p>
      <button type="button" onClick={onUpgrade} className="text-[10px] font-bold text-primary whitespace-nowrap hover:underline">
        Quitar con Premium
      </button>
      <button type="button" onClick={() => setDismissed(true)} className="p-1 hover:bg-surface rounded-full" aria-label="Cerrar anuncio">
        <X size={14} className="text-muted" />
      </button>
    </div>
  )
}