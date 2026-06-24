import { useI18n } from '../i18n/I18nContext'

interface LogoProps {
  size?: 'sm' | 'md' | 'lg'
  showTagline?: boolean
  onClick?: () => void
  className?: string
}

const SIZES = {
  sm: { mark: 36, brand: 'text-[15px]', product: 'text-[13px]', tagline: 'text-[10px]', gap: 'gap-2.5' },
  md: { mark: 44, brand: 'text-[18px]', product: 'text-[15px]', tagline: 'text-[11px]', gap: 'gap-3' },
  lg: { mark: 56, brand: 'text-[24px]', product: 'text-[19px]', tagline: 'text-[13px]', gap: 'gap-4' },
}

function LogoMark({ size }: { size: number }) {
  return (
    <div
      className="logo-mark relative shrink-0 rounded-[20%] bg-surface p-[3px] card-elevated"
      style={{ width: size, height: size }}
    >
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden
      >
        <rect width="40" height="40" rx="10" fill="#F3EBE2" />
        <ellipse cx="28" cy="22" rx="9" ry="6" fill="#9B6B3D" />
        <ellipse cx="14" cy="20" rx="7" ry="7" fill="#C9952A" />
        <circle cx="11" cy="18" r="1.5" fill="#1A120B" />
        <circle cx="16" cy="18" r="1.5" fill="#1A120B" />
        <ellipse cx="13.5" cy="21" rx="2" ry="1.2" fill="#C44B3F" />
        <path d="M8 20 C4 20 2 24 4 26" stroke="#6B4423" strokeWidth="2" strokeLinecap="round" />
        <path d="M36 22 L38 20 M36 22 L38 24" stroke="#3D7A4A" strokeWidth="1.5" strokeLinecap="round" />
      </svg>
    </div>
  )
}

export function Logo({ size = 'md', showTagline = false, onClick, className = '' }: LogoProps) {
  const { t } = useI18n()
  const s = SIZES[size]

  const content = (
    <>
      <LogoMark size={s.mark} />
      <div className="flex flex-col justify-center min-w-0">
        <span className={`${s.brand} font-semibold text-ink leading-none tracking-[-0.03em]`}>
          Salchi
        </span>
        <span className={`${s.product} font-extrabold brand-gradient leading-none -mt-0.5 tracking-[-0.02em]`}>
          Chat
        </span>
        <span className="logo-accent-bar mt-1.5" aria-hidden />
        {showTagline && (
          <p className={`${s.tagline} text-muted font-medium mt-2 leading-snug`}>
            {t.logo.tagline}
          </p>
        )}
      </div>
    </>
  )

  const base = ['inline-flex items-center', s.gap, className].filter(Boolean).join(' ')

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-label="SalchiChat"
        className={`${base} text-left hover:opacity-90 transition-all active:scale-[0.98]`}
      >
        {content}
      </button>
    )
  }

  return <div className={`${base} text-left`}>{content}</div>
}