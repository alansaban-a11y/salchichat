export type DachshundSize = 'mini' | 'standard' | 'kaninchen'
export type DachshundColor = 'rojo' | 'negro' | 'chocolate' | 'dapple' | 'arlequin' | 'crema' | 'atigrado'
export type DachshundSex = 'macho' | 'hembra'

export interface DachshundInfo {
  name: string
  avatar: string
  size: DachshundSize
  color: DachshundColor
  age: number
  weight: number
  sex: DachshundSex
  vaccinated: boolean
  healthNotes?: string[]
  gallery?: string[]
}

export interface User {
  id: string
  name: string
  avatar: string
  bio: string
  country: string
  countryCode: string
  countryFlag: string
  region: string
  city: string
  languages: string[]
  interests: string[]
  online: boolean
  lastSeen?: string
  memberSince: string
  dog: DachshundInfo
}

export interface Rating {
  fromUserId: string
  toUserId: string
  score: number
  comment?: string
  date: string
}

export interface Message {
  id: string
  chatId: string
  senderId: string
  text: string
  timestamp: string
  read: boolean
}

export interface Chat {
  id: string
  participantIds: string[]
  lastMessage?: string
  lastMessageTime?: string
  unread: number
}

export interface Category {
  id: string
  name: string
  icon: string
  type: 'country' | 'place' | 'interest'
}

export type Tab = 'chats' | 'discover' | 'contacts' | 'ranking' | 'profile' | 'shop' | 'map'
export type DiscoverFilter = 'all' | 'country' | 'place' | 'interest'