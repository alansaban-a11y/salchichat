import { useState, useEffect, useCallback } from 'react'

export interface PushNotification {
  id: string
  title: string
  body: string
  icon: string
  time: string
  read: boolean
  type: 'playdate' | 'chat' | 'like' | 'premium' | 'shop'
}

const MOCK_NOTIFICATIONS: Omit<PushNotification, 'id' | 'read'>[] = [
  { title: 'Playdate cerca tuyo', body: 'Sofía organizó un playdate domingo en el parque 🐾', icon: '📍', time: 'Hace 2 min', type: 'playdate' },
  { title: 'Nuevo ladrido', body: 'James Wilson te envió un mensaje sobre prevención de hernia', icon: '💬', time: 'Hace 15 min', type: 'chat' },
  { title: 'Tu short está on fire', body: 'Bruno recibió 12 ladridos de amor ❤️', icon: '🔥', time: 'Hace 1 h', type: 'like' },
  { title: 'Oferta Salchi Premium', body: 'Mapa de salchicheros + chat privado por $4.99/mes', icon: '👑', time: 'Hace 3 h', type: 'premium' },
  { title: 'Tienda Salchichera', body: 'Cama ortopédica para salchicha con 20% off en Amazon', icon: '🛒', time: 'Ayer', type: 'shop' },
]

export function usePushNotifications(isPremium: boolean) {
  const [notifications, setNotifications] = useState<PushNotification[]>(() =>
    MOCK_NOTIFICATIONS.map((n, i) => ({ ...n, id: `n${i}`, read: false })),
  )
  const [activeToast, setActiveToast] = useState<PushNotification | null>(null)
  const [permission, setPermission] = useState<'default' | 'granted' | 'denied'>('default')

  const unreadCount = notifications.filter(n => !n.read).length

  const requestPermission = useCallback(() => {
    setPermission('granted')
  }, [])

  const markRead = useCallback((id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, read: true } : n))
  }, [])

  const markAllRead = useCallback(() => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })))
  }, [])

  const dismissToast = useCallback(() => setActiveToast(null), [])

  useEffect(() => {
    if (permission !== 'granted') return

    const timers: ReturnType<typeof setTimeout>[] = []
    const schedule = [
      { delay: 8000, idx: 0 },
      { delay: 22000, idx: 1 },
      { delay: 45000, idx: isPremium ? 2 : 3 },
    ]

    schedule.forEach(({ delay, idx }) => {
      const t = setTimeout(() => {
        const notif = MOCK_NOTIFICATIONS[idx]
        if (!notif) return
        const full: PushNotification = {
          ...notif,
          id: `live-${Date.now()}`,
          read: false,
        }
        setActiveToast(full)
        setNotifications(prev => [full, ...prev])
      }, delay)
      timers.push(t)
    })

    return () => timers.forEach(clearTimeout)
  }, [permission, isPremium])

  return {
    notifications,
    unreadCount,
    activeToast,
    permission,
    requestPermission,
    markRead,
    markAllRead,
    dismissToast,
  }
}