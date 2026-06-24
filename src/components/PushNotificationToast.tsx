import { X, Bell } from 'lucide-react'
import type { PushNotification } from '../hooks/usePushNotifications'

interface PushNotificationToastProps {
  notification: PushNotification
  onDismiss: () => void
  onClick?: () => void
}

export function PushNotificationToast({ notification, onDismiss, onClick }: PushNotificationToastProps) {
  return (
    <div className="fixed top-4 left-4 right-4 lg:left-auto lg:right-6 lg:max-w-sm z-[200] animate-slide-down">
      <button
        type="button"
        onClick={onClick}
        className="w-full flex items-start gap-3 p-4 bg-surface border border-border rounded-2xl card-elevated shadow-[0_12px_40px_rgba(26,18,11,0.15)] text-left hover:border-primary/30 transition-colors"
      >
        <div className="w-10 h-10 rounded-xl bg-primary-light flex items-center justify-center text-xl shrink-0">
          {notification.icon}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1.5 mb-0.5">
            <Bell size={10} className="text-primary" />
            <p className="text-[10px] font-bold text-primary uppercase tracking-wider">Notificación</p>
            <span className="text-[10px] text-muted ml-auto">{notification.time}</span>
          </div>
          <p className="text-sm font-bold text-ink truncate">{notification.title}</p>
          <p className="text-xs text-muted line-clamp-2 mt-0.5">{notification.body}</p>
        </div>
        <button
          type="button"
          onClick={e => { e.stopPropagation(); onDismiss() }}
          className="p-1 rounded-full hover:bg-app-secondary shrink-0"
          aria-label="Cerrar"
        >
          <X size={16} className="text-muted" />
        </button>
      </button>
    </div>
  )
}