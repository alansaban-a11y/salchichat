import type { ButtonHTMLAttributes, ReactNode } from 'react'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'destructive' | 'pill' | 'pillActive' | 'disabled' | 'accent'
export type ButtonSize = 'xs' | 'sm' | 'md' | 'lg' | 'icon'

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant
  size?: ButtonSize
  fullWidth?: boolean
  children: ReactNode
}

const VARIANTS: Record<ButtonVariant, string> = {
  primary: 'bg-primary text-white font-semibold hover:bg-primary-dark active:scale-[0.98] shadow-[0_2px_12px_rgba(155,107,61,0.28)] disabled:opacity-50 disabled:cursor-not-allowed disabled:shadow-none',
  accent: 'salchi-gradient text-white font-semibold hover:brightness-[1.06] active:scale-[0.98] shadow-[0_2px_14px_rgba(196,75,63,0.3)] disabled:opacity-50',
  secondary: 'bg-surface text-primary border border-primary/25 font-semibold hover:bg-primary-light hover:border-primary/40',
  ghost: 'bg-transparent text-ink-secondary font-medium hover:text-ink hover:bg-app-secondary/80',
  destructive: 'bg-transparent text-accent border border-accent/25 font-semibold hover:bg-accent/6',
  pill: 'bg-surface text-ink-secondary border border-border font-medium hover:border-primary/30 hover:text-ink hover:bg-surface-hover shadow-[0_1px_2px_rgba(26,18,11,0.04)]',
  pillActive: 'bg-primary text-white border border-primary font-semibold shadow-[0_2px_8px_rgba(155,107,61,0.25)]',
  disabled: 'bg-app-secondary text-muted font-semibold cursor-default',
}

const SIZES: Record<ButtonSize, string> = {
  xs: 'text-xs px-3 py-1.5 rounded-full',
  sm: 'text-xs px-3.5 py-2 rounded-xl',
  md: 'text-sm px-4 py-2.5 rounded-xl',
  lg: 'text-sm px-5 py-3 rounded-xl font-bold',
  icon: 'p-2.5 rounded-xl',
}

export function Button({
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  className = '',
  disabled,
  children,
  ...props
}: ButtonProps) {
  const isDisabledStyle = variant === 'disabled'

  return (
    <button
      type="button"
      disabled={disabled || isDisabledStyle}
      className={[
        'inline-flex items-center justify-center gap-1.5 transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/35 focus-visible:ring-offset-2',
        VARIANTS[variant],
        SIZES[size],
        fullWidth ? 'w-full' : '',
        className,
      ].filter(Boolean).join(' ')}
      {...props}
    >
      {children}
    </button>
  )
}