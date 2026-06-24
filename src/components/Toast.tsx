import { Portal } from './Portal'

interface ToastProps {
  message: string
}

export function Toast({ message }: ToastProps) {
  return (
    <Portal>
      <div
        className="fixed left-1/2 -translate-x-1/2 z-[110] px-5 py-3.5 glass-nav text-ink rounded-2xl text-sm font-semibold card-elevated animate-fade-in max-w-[90vw] text-center border border-border/60"
        style={{ bottom: 'calc(5.5rem + env(safe-area-inset-bottom))' }}
      >
        {message}
      </div>
    </Portal>
  )
}