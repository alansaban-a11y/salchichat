import { MapPin, Crown, Lock, Navigation, Users } from 'lucide-react'
import type { User } from '../types'
import { MAP_CENTER, getNearbyPins } from '../data/nearbyOwners'
import { Badge } from './ui/Badge'
import { Button } from './Button'

interface SalchiMapProps {
  users: User[]
  myProfile: User
  isPremium: boolean
  onUpgrade: () => void
  onViewUser: (user: User) => void
  onStartChat: (userId: string) => void
}

export function SalchiMap({ users, myProfile, isPremium, onUpgrade, onViewUser, onStartChat }: SalchiMapProps) {
  const pins = getNearbyPins(users, myProfile.city)

  if (!isPremium) {
    return (
      <div className="flex-1 flex flex-col items-center justify-center p-8 text-center min-h-0 bg-app">
        <div className="w-24 h-24 rounded-3xl premium-gradient flex items-center justify-center mb-6 shadow-lg">
          <Lock size={36} className="text-white" />
        </div>
        <Badge variant="premium" className="mb-3">👑 Premium</Badge>
        <h2 className="text-xl font-bold text-ink mb-2">Mapa de Salchicheros</h2>
        <p className="text-sm text-muted max-w-sm mb-6 leading-relaxed">
          Descubrí dueños de salchichas cerca tuyo, playdates destacados y salchicheros Premium en tu zona.
        </p>
        <Button variant="accent" onClick={onUpgrade} className="premium-gradient !border-0 !text-white font-bold">
          <Crown size={16} className="mr-2" />
          Desbloquear con Premium — $4.99/mes
        </Button>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col min-h-0">
      <header className="px-5 lg:px-8 pt-5 pb-4 border-b border-border/60 bg-surface/60 shrink-0">
        <div className="flex items-center justify-between">
          <div>
            <p className="section-label">Premium</p>
            <h1 className="text-lg font-bold text-ink flex items-center gap-2">
              <MapPin size={18} className="text-primary" />
              Salchicheros cerca
            </h1>
          </div>
          <Badge variant="premium">👑 Activo</Badge>
        </div>
        <p className="text-xs text-muted mt-1 flex items-center gap-1">
          <Navigation size={12} />
          {myProfile.city} · {pins.length} salchicheros en 5 km
        </p>
      </header>

      <div className="flex-1 relative min-h-[300px] bg-gradient-to-br from-emerald/5 via-app to-primary-light/30 overflow-hidden">
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: `
              linear-gradient(rgba(155,107,61,0.08) 1px, transparent 1px),
              linear-gradient(90deg, rgba(155,107,61,0.08) 1px, transparent 1px)
            `,
            backgroundSize: '40px 40px',
          }}
        />

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-4 h-4 rounded-full bg-primary border-2 border-white shadow-lg z-10">
          <span className="absolute inset-0 rounded-full bg-primary/30 animate-ping" />
        </div>
        <p className="absolute top-1/2 left-1/2 -translate-x-1/2 translate-y-4 text-[10px] font-bold text-primary bg-white/90 px-2 py-0.5 rounded-full z-10">
          Tú · {myProfile.dog.name}
        </p>

        {pins.map((pin, i) => {
          const user = users.find(u => u.id === pin.userId)
          if (!user) return null
          const positions = [
            'top-[22%] left-[28%]', 'top-[35%] right-[22%]', 'bottom-[30%] left-[18%]',
            'bottom-[25%] right-[30%]', 'top-[18%] right-[38%]', 'top-[55%] left-[42%]',
            'bottom-[40%] right-[15%]', 'top-[42%] left-[12%]',
          ]
          return (
            <button
              key={pin.userId}
              type="button"
              onClick={() => onViewUser(user)}
              className={`absolute ${positions[i]} z-20 group`}
              style={{ transform: 'translate(-50%, -50%)' }}
            >
              <div className={`relative w-10 h-10 rounded-full flex items-center justify-center text-lg border-2 border-white shadow-md transition-transform group-hover:scale-110 ${
                pin.isPlaydateHost ? 'bg-accent text-white' : 'bg-surface'
              }`}>
                {user.dog.avatar}
                {pin.isPremium && (
                  <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full premium-gradient flex items-center justify-center text-[8px]">👑</span>
                )}
              </div>
              <div className="absolute top-full left-1/2 -translate-x-1/2 mt-1 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
                <div className="bg-ink text-white text-[10px] font-semibold px-2 py-1 rounded-lg whitespace-nowrap shadow-lg">
                  {user.dog.name} · {pin.distance}
                </div>
              </div>
            </button>
          )
        })}

        <div className="absolute bottom-4 left-4 right-4 bg-surface/95 backdrop-blur-sm rounded-2xl border border-border p-3 card-shadow">
          <p className="text-[10px] font-bold text-muted uppercase mb-2 flex items-center gap-1">
            <Users size={12} /> Cerca de {MAP_CENTER.lat.toFixed(2)}, {MAP_CENTER.lng.toFixed(2)}
          </p>
          <div className="flex gap-2 overflow-x-auto app-scroll-x pb-1">
            {pins.slice(0, 4).map(pin => {
              const user = users.find(u => u.id === pin.userId)
              if (!user) return null
              return (
                <button
                  key={pin.userId}
                  type="button"
                  onClick={() => onStartChat(user.id)}
                  className="shrink-0 flex items-center gap-2 px-3 py-2 bg-app-secondary rounded-xl border border-border hover:border-primary/30 transition-colors"
                >
                  <span className="text-lg">{user.dog.avatar}</span>
                  <div className="text-left">
                    <p className="text-xs font-bold text-ink">{user.dog.name}</p>
                    <p className="text-[10px] text-muted">{pin.distance}</p>
                  </div>
                  {pin.isPlaydateHost && <Badge variant="destructive">Playdate</Badge>}
                </button>
              )
            })}
          </div>
        </div>
      </div>
    </div>
  )
}