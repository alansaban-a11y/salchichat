import type { ReactNode } from 'react'

type BadgeVariant = 'default' | 'premium' | 'success' | 'outline' | 'destructive'

interface BadgeProps {
  children: ReactNode
  variant?: BadgeVariant
  className?: string
}

const VARIANTS: Record<BadgeVariant, string> = {
  default: 'bg-primary-light text-primary border-primary/20',
  premium: 'bg-gradient-to-r from-amber-400/20 to-orange-500/20 text-amber-800 border-amber-400/40',
  success: 'bg-emerald/10 text-emerald border-emerald/20',
  outline: 'bg-transparent text-muted border-border',
  destructive: 'bg-accent/10 text-accent border-accent/20',
}

export function Badge({ children, variant = 'default', className = '' }: BadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${VARIANTS[variant]} ${className}`}>
      {children}
    </span>
  )
}