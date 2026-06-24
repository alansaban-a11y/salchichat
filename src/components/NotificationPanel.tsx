import { Bell, CheckCheck } from 'lucide-react'
import type { PushNotification } from '../hooks/usePushNotifications'
import { Badge } from './ui/Badge'
import { Button } from './Button'

interface NotificationPanelProps {
  notifications: PushNotification[]
  unreadCount: number
  permission: 'default' | 'granted' | 'denied'
  onRequestPermission: () => void
  onMarkRead: (id: string) => void
  onMarkAllRead: () => void
}

export function NotificationPanel({
  notifications, unreadCount, permission, onRequestPermission, onMarkRead, onMarkAllRead,
}: NotificationPanelProps) {
  if (permission === 'default') {
    return (
      <div className="mx-4 mb-4 p-4 rounded-2xl bg-primary-light border border-primary/20 text-center">
        <Bell size={24} className="text-primary mx-auto mb-2" />
        <p className="text-sm font-bold text-ink mb-1">Activá las notificaciones</p>
        <p className="text-xs text-muted mb-3">Playdates, mensajes y ofertas salchicheras</p>
        <Button size="sm" onClick={onRequestPermission}>Activar notificaciones</Button>
      </div>
    )
  }

  return (
    <div className="mx-4 mb-4">
      <div className="flex items-center justify-between mb-2">
        <p className="text-xs font-bold text-primary flex items-center gap-1.5">
          <Bell size={14} />
          Notificaciones
          {unreadCount > 0 && <Badge variant="destructive">{unreadCount}</Badge>}
        </p>
        {unreadCount > 0 && (
          <button type="button" onClick={onMarkAllRead} className="text-[10px] font-semibold text-muted hover:text-primary flex items-center gap-1">
            <CheckCheck size={12} /> Marcar todas
          </button>
        )}
      </div>
      <div className="space-y-2 max-h-48 overflow-y-auto app-scroll">
        {notifications.slice(0, 5).map(n => (
          <button
            key={n.id}
            type="button"
            onClick={() => onMarkRead(n.id)}
            className={`w-full flex items-start gap-2.5 p-3 rounded-xl border text-left transition-colors ${
              n.read ? 'bg-surface border-border/50 opacity-60' : 'bg-primary-light/40 border-primary/15'
            }`}
          >
            <span className="text-lg shrink-0">{n.icon}</span>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-ink truncate">{n.title}</p>
              <p className="text-[10px] text-muted line-clamp-1">{n.body}</p>
            </div>
            <span className="text-[9px] text-muted shrink-0">{n.time}</span>
          </button>
        ))}
      </div>
    </div>
  )
}