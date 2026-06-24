import type { ReactNode } from 'react'
import { Portal } from './Portal'
import { useBodyScrollLock } from '../hooks/useBodyScrollLock'

interface ModalProps {
  onClose: () => void
  children: ReactNode
  className?: string
}

export function Modal({ onClose, children, className = 'max-w-sm' }: ModalProps) {
  useBodyScrollLock(true)

  return (
    <Portal>
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 backdrop-blur-sm p-4"
        onClick={onClose}
        role="dialog"
        aria-modal="true"
      >
        <div
          className={`bg-surface w-full ${className} mx-auto rounded-2xl border border-border card-shadow`}
          onClick={e => e.stopPropagation()}
        >
          {children}
        </div>
      </div>
    </Portal>
  )
}