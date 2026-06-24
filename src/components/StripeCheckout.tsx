import { useState } from 'react'
import { CreditCard, Lock, Loader2 } from 'lucide-react'
import { PREMIUM_PRICE } from '../hooks/usePremium'
import { Button } from './Button'

type CheckoutPhase = 'idle' | 'processing' | 'success' | 'error'

interface StripeCheckoutProps {
  onSuccess: () => void
  onCancel: () => void
}

export function StripeCheckout({ onSuccess, onCancel }: StripeCheckoutProps) {
  const [phase, setPhase] = useState<CheckoutPhase>('idle')
  const [cardNumber, setCardNumber] = useState('')
  const [expiry, setExpiry] = useState('')
  const [cvc, setCvc] = useState('')

  const formatCard = (v: string) => {
    const digits = v.replace(/\D/g, '').slice(0, 16)
    return digits.replace(/(\d{4})(?=\d)/g, '$1 ').trim()
  }

  const handlePay = async () => {
    setPhase('processing')
    await new Promise(r => setTimeout(r, 2200))
    setPhase('success')
    await new Promise(r => setTimeout(r, 1200))
    onSuccess()
  }

  const canPay = cardNumber.replace(/\s/g, '').length >= 16 && expiry.length >= 5 && cvc.length >= 3

  if (phase === 'processing') {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-4">
        <Loader2 size={40} className="text-primary animate-spin" />
        <p className="text-sm font-semibold text-ink">Procesando con Stripe…</p>
        <p className="text-xs text-muted">No cierres esta ventana</p>
      </div>
    )
  }

  if (phase === 'success') {
    return (
      <div className="flex flex-col items-center justify-center py-12 gap-3">
        <div className="w-16 h-16 rounded-full bg-emerald/10 flex items-center justify-center text-3xl">✅</div>
        <p className="text-lg font-bold text-ink">¡Bienvenido a Premium!</p>
        <p className="text-sm text-muted">Tu salchicha ahora tiene superpoderes 🐾</p>
      </div>
    )
  }

  return (
    <div className="p-5 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-[#635BFF] flex items-center justify-center">
            <CreditCard size={16} className="text-white" />
          </div>
          <div>
            <p className="text-sm font-bold text-ink">Stripe Checkout</p>
            <p className="text-[10px] text-muted">Pago seguro simulado</p>
          </div>
        </div>
        <div className="text-right">
          <p className="text-lg font-bold text-ink tabular-nums">${PREMIUM_PRICE}</p>
          <p className="text-[10px] text-muted">/mes</p>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <label className="text-[10px] font-bold text-muted uppercase tracking-wider mb-1 block">Número de tarjeta</label>
          <input
            type="text"
            inputMode="numeric"
            placeholder="4242 4242 4242 4242"
            value={cardNumber}
            onChange={e => setCardNumber(formatCard(e.target.value))}
            className="w-full px-4 py-3 bg-app-secondary border border-border rounded-xl text-sm text-ink outline-none focus:ring-2 focus:ring-primary/20 font-mono"
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="text-[10px] font-bold text-muted uppercase tracking-wider mb-1 block">Vencimiento</label>
            <input
              type="text"
              placeholder="MM/AA"
              value={expiry}
              onChange={e => setExpiry(e.target.value.replace(/[^\d/]/g, '').slice(0, 5))}
              className="w-full px-4 py-3 bg-app-secondary border border-border rounded-xl text-sm text-ink outline-none focus:ring-2 focus:ring-primary/20 font-mono"
            />
          </div>
          <div>
            <label className="text-[10px] font-bold text-muted uppercase tracking-wider mb-1 block">CVC</label>
            <input
              type="text"
              inputMode="numeric"
              placeholder="123"
              value={cvc}
              onChange={e => setCvc(e.target.value.replace(/\D/g, '').slice(0, 4))}
              className="w-full px-4 py-3 bg-app-secondary border border-border rounded-xl text-sm text-ink outline-none focus:ring-2 focus:ring-primary/20 font-mono"
            />
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 text-[10px] text-muted bg-app-secondary rounded-xl px-3 py-2">
        <Lock size={12} />
        <span>Demo: usá 4242 4242 4242 4242 · Cualquier fecha futura</span>
      </div>

      <div className="flex gap-2 pt-1">
        <Button variant="secondary" fullWidth onClick={onCancel}>Cancelar</Button>
        <Button variant="accent" fullWidth onClick={handlePay} disabled={!canPay} className="premium-gradient !border-0">
          Pagar ${PREMIUM_PRICE}/mes
        </Button>
      </div>
    </div>
  )
}