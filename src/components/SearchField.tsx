import { Search, X } from 'lucide-react'

interface SearchFieldProps {
  value: string
  onChange: (value: string) => void
  placeholder: string
  ariaLabel?: string
  size?: 'sm' | 'md'
  className?: string
}

export function SearchField({ value, onChange, placeholder, ariaLabel, size = 'md', className = '' }: SearchFieldProps) {
  const textSize = size === 'sm' ? 'text-sm' : 'text-sm'
  const pad = size === 'sm' ? 'px-3.5 py-2.5' : 'px-4 py-3'

  return (
    <div className={`flex items-center gap-2.5 bg-surface border border-border/80 rounded-2xl ${pad} shadow-[0_1px_3px_rgba(26,18,11,0.04)] focus-within:border-primary/35 focus-within:ring-2 focus-within:ring-primary/12 transition-all ${className}`}>
      <Search size={size === 'sm' ? 15 : 17} className="text-muted shrink-0" strokeWidth={2.25} aria-hidden />
      <input
        type="search"
        value={value}
        onChange={e => onChange(e.target.value)}
        placeholder={placeholder}
        aria-label={ariaLabel ?? placeholder}
        className={`flex-1 bg-transparent border-none outline-none ${textSize} text-ink placeholder:text-muted/80 min-w-0 font-medium`}
      />
      {value && (
        <button
          type="button"
          onClick={() => onChange('')}
          className="p-1 text-muted hover:text-ink hover:bg-app-secondary rounded-lg transition-colors shrink-0"
          aria-label="Clear"
        >
          <X size={size === 'sm' ? 14 : 16} strokeWidth={2.5} />
        </button>
      )}
    </div>
  )
}