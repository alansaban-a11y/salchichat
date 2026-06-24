import { X, Crown, MessageCircle, MapPin, Filter, BadgeCheck, Sparkles, Video } from 'lucide-react'
import { useState } from 'react'
import { PREMIUM_PRICE } from '../hooks/usePremium'
import { Modal } from './Modal'
import { Button } from './Button'
import { Badge } from './ui/Badge'
import { StripeCheckout } from './StripeCheckout'

interface PremiumModalProps {
  open: boolean
  onClose: () => void
  isPremium: boolean
  onSubscribe: () => void
  onCancel?: () => void
}

const BENEFITS = [
  { icon: MessageCircle, label: 'Chat privado ilimitado', desc: 'Mensajes directos sin límites' },
  { icon: MapPin, label: 'Mapa de salchicheros cerca', desc: 'Encuentra playdates a tu alrededor' },
  { icon: Sparkles, label: 'Playdates destacados', desc: 'Aparecé primero en eventos' },
  { icon: Filter, label: 'Filtros avanzados', desc: 'Por tamaño, color, salud y más' },
  { icon: BadgeCheck, label: 'Insignia Premium', desc: 'Badge dorado en tu perfil' },
  { icon: Video, label: 'Sin anuncios', desc: 'Experiencia limpia, cero banners' },
]

export function PremiumModal({ open, onClose, isPremium, onSubscribe, onCancel }: PremiumModalProps) {
  const [showCheckout, setShowCheckout] = useState(false)

  if (!open) return null

  const handleSuccess = () => {
    onSubscribe()
    setShowCheckout(false)
    onClose()
  }

  return (
    <Modal onClose={onClose} className="max-w-md p-0 overflow-hidden">
      <div className="premium-gradient p-5 text-white relative">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 p-1.5 rounded-full bg-white/20 hover:bg-white/30 transition-colors"
          aria-label="Cerrar"
        >
          <X size={18} />
        </button>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
            <Crown size={24} />
          </div>
          <div>
            <Badge variant="premium" className="!bg-white/20 !text-white !border-white/30 mb-1">
              👑 Salchi Premium
            </Badge>
            <h2 className="text-xl font-bold">Hazte Salchi Premium</h2>
          </div>
        </div>
        <p className="text-sm text-white/85 leading-relaxed">
          La membresía para dueños que van en serio. Monetizá tu pasión salchichera.
        </p>
        <p className="text-2xl font-bold mt-3 tabular-nums">
          ${PREMIUM_PRICE}<span className="text-sm font-medium text-white/70">/mes</span>
        </p>
      </div>

      {isPremium ? (
        <div className="p-6 text-center space-y-4">
          <div className="text-5xl">🎉</div>
          <p className="text-lg font-bold text-ink">¡Ya sos Premium!</p>
          <p className="text-sm text-muted">Disfrutá todos los beneficios salchicheros</p>
          {onCancel && (
            <Button variant="ghost" size="sm" onClick={onCancel} className="text-muted">
              Cancelar suscripción (demo)
            </Button>
          )}
        </div>
      ) : showCheckout ? (
        <StripeCheckout
          onSuccess={handleSuccess}
          onCancel={() => setShowCheckout(false)}
        />
      ) : (
        <div className="p-5 space-y-4">
          <p className="text-xs font-bold text-primary uppercase tracking-wider">Beneficios incluidos</p>
          <ul className="space-y-3">
            {BENEFITS.map(b => (
              <li key={b.label} className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-primary-light flex items-center justify-center shrink-0">
                  <b.icon size={16} className="text-primary" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-ink">{b.label}</p>
                  <p className="text-xs text-muted">{b.desc}</p>
                </div>
              </li>
            ))}
          </ul>
          <Button fullWidth variant="accent" onClick={() => setShowCheckout(true)} className="premium-gradient !border-0 !text-white font-bold py-3.5">
            <Crown size={16} className="mr-2" />
            Suscribirme — ${PREMIUM_PRICE}/mes
          </Button>
          <p className="text-[10px] text-center text-muted">Cancelá cuando quieras · Pago seguro con Stripe</p>
        </div>
      )}
    </Modal>
  )
}