import type { User } from '../types'

export interface MapPin {
  userId: string
  lat: number
  lng: number
  distance: string
  isPlaydateHost?: boolean
  isPremium?: boolean
}

export const MAP_CENTER = { lat: 19.4326, lng: -99.1332 }

export function getNearbyPins(users: User[], _myCity?: string): MapPin[] {
  const offsets = [
    { lat: 0.012, lng: 0.008, distance: '1.2 km' },
    { lat: -0.018, lng: 0.015, distance: '2.4 km' },
    { lat: 0.025, lng: -0.02, distance: '3.1 km' },
    { lat: -0.008, lng: -0.025, distance: '1.8 km' },
    { lat: 0.035, lng: 0.01, distance: '4.5 km' },
    { lat: -0.03, lng: -0.012, distance: '3.8 km' },
    { lat: 0.005, lng: 0.032, distance: '2.0 km' },
    { lat: -0.022, lng: 0.028, distance: '3.5 km' },
  ]

  return users.slice(0, offsets.length).map((user, i) => ({
    userId: user.id,
    lat: MAP_CENTER.lat + offsets[i].lat,
    lng: MAP_CENTER.lng + offsets[i].lng,
    distance: offsets[i].distance,
    isPlaydateHost: user.interests.some(i => i.toLowerCase().includes('playdate')),
    isPremium: i % 3 === 0,
  }))
}