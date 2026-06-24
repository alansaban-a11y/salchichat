import { Crown } from 'lucide-react'
import { PREMIUM_PRICE } from '../hooks/usePremium'

interface PremiumFloatingButtonProps {
  isPremium: boolean
  onClick: () => void
}

export function PremiumFloatingButton({ isPremium, onClick }: PremiumFloatingButtonProps) {
  if (isPremium) return null

  return (
    <button
      type="button"
      onClick={onClick}
      className="fixed bottom-[5.5rem] lg:bottom-6 left-4 lg:left-8 z-30 flex items-center gap-2 px-4 py-3 premium-gradient text-white font-bold text-xs rounded-2xl shadow-[0_8px_32px_rgba(201,149,42,0.45)] hover:brightness-110 active:scale-[0.97] transition-all animate-premium-pulse max-w-[calc(100%-2rem)]"
      aria-label="Hazte Salchi Premium"
    >
      <Crown size={18} strokeWidth={2.5} />
      <span className="hidden sm:inline">Hazte Salchi Premium</span>
      <span className="sm:hidden">Premium</span>
      <span className="bg-white/25 px-2 py-0.5 rounded-full text-[10px] tabular-nums">${PREMIUM_PRICE}/mes</span>
    </button>
  )
}