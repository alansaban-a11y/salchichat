import { useState, useCallback, useEffect } from 'react'
import type { Chat, Message, Rating, User } from '../types'
import {
  currentUser,
  mockUsers,
  initialChats,
  initialMessages,
  initialRatings,
  initialContacts,
  CURRENT_USER_ID,
} from '../data/mockData'
import { getCountryByName } from '../data/countries'
import { isUserPublishedShort, mergeShorts, type VibeShort } from '../data/shortsData'
import { getClip, isAllowedShortVideoUrl } from '../data/dachshundVideos'

const STORAGE_KEY = 'salchichat-state'
const STORAGE_VERSION = 11

interface AppState {
  version: number
  contacts: string[]
  chats: Chat[]
  messages: Message[]
  ratings: Rating[]
  shorts: VibeShort[]
  myProfile: User
}

function migrateProfile(profile: Partial<User>): User {
  const country = profile.country ?? currentUser.country
  const meta = getCountryByName(country)
  return {
    ...currentUser,
    ...profile,
    country,
    countryCode: profile.countryCode ?? meta?.code ?? currentUser.countryCode,
    countryFlag: profile.countryFlag ?? meta?.flag ?? currentUser.countryFlag,
    region: profile.region ?? meta?.region ?? currentUser.region,
    languages: profile.languages ?? currentUser.languages,
    memberSince: profile.memberSince ?? currentUser.memberSince,
    dog: profile.dog ?? currentUser.dog,
  }
}

function loadState(): AppState {
  const defaults: AppState = {
    version: STORAGE_VERSION,
    contacts: initialContacts,
    chats: initialChats,
    messages: initialMessages,
    ratings: initialRatings,
    shorts: mergeShorts(),
    myProfile: currentUser,
  }

  try {
    const saved = localStorage.getItem(STORAGE_KEY)
      ?? localStorage.getItem('adastrachat-state')
      ?? localStorage.getItem('nexuschat-state')
    if (!saved) return defaults
    const parsed = JSON.parse(saved)
    if (!parsed || typeof parsed !== 'object') return defaults

    const savedVersion = typeof parsed.version === 'number' ? parsed.version : 0
    const rawShorts = Array.isArray(parsed.shorts) ? parsed.shorts : []
    const persistedShorts = savedVersion < STORAGE_VERSION
      ? rawShorts.filter((s: VibeShort) => isUserPublishedShort(s))
      : rawShorts

    return {
      version: STORAGE_VERSION,
      contacts: Array.isArray(parsed.contacts) ? parsed.contacts : defaults.contacts,
      chats: Array.isArray(parsed.chats) ? parsed.chats : defaults.chats,
      messages: Array.isArray(parsed.messages) ? parsed.messages : defaults.messages,
      ratings: Array.isArray(parsed.ratings) ? parsed.ratings : defaults.ratings,
      shorts: mergeShorts(persistedShorts),
      myProfile: migrateProfile(parsed.myProfile ?? {}),
    }
  } catch {
    return defaults
  }
}

function saveState(state: AppState) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(state))
}

export function useStore() {
  const [state, setState] = useState<AppState>(loadState)

  useEffect(() => {
    saveState(state)
  }, [state])

  const getUser = useCallback((id: string): User | undefined => {
    if (id === CURRENT_USER_ID) return state.myProfile
    return mockUsers.find(u => u.id === id)
  }, [state.myProfile])

  const getUserRating = useCallback((userId: string) => {
    const userRatings = state.ratings.filter(r => r.toUserId === userId)
    if (userRatings.length === 0) return { average: 0, count: 0 }
    const sum = userRatings.reduce((acc, r) => acc + r.score, 0)
    return { average: sum / userRatings.length, count: userRatings.length }
  }, [state.ratings])

  const getMyRatingFor = useCallback((userId: string) => {
    return state.ratings.find(r => r.fromUserId === CURRENT_USER_ID && r.toUserId === userId)
  }, [state.ratings])

  const addContact = useCallback((userId: string) => {
    if (userId === CURRENT_USER_ID) return
    setState(prev => {
      if (prev.contacts.includes(userId)) return prev
      return { ...prev, contacts: [...prev.contacts, userId] }
    })
  }, [])

  const removeContact = useCallback((userId: string) => {
    setState(prev => ({
      ...prev,
      contacts: prev.contacts.filter(id => id !== userId),
    }))
  }, [])

  const isContact = useCallback((userId: string) => {
    return state.contacts.includes(userId)
  }, [state.contacts])

  const rateUser = useCallback((userId: string, score: number, comment?: string) => {
    if (userId === CURRENT_USER_ID) return
    const clamped = Math.min(5, Math.max(1, Math.round(score)))
    setState(prev => {
      const existing = prev.ratings.findIndex(
        r => r.fromUserId === CURRENT_USER_ID && r.toUserId === userId
      )
      const newRating: Rating = {
        fromUserId: CURRENT_USER_ID,
        toUserId: userId,
        score: clamped,
        comment: comment?.trim() || undefined,
        date: new Date().toISOString().split('T')[0],
      }
      const ratings = [...prev.ratings]
      if (existing >= 0) ratings[existing] = newRating
      else ratings.push(newRating)
      return { ...prev, ratings }
    })
  }, [])

  const sendMessage = useCallback((chatId: string, text: string) => {
    const trimmed = text.trim()
    if (!trimmed) return
    const now = new Date()
    const time = now.toLocaleTimeString(undefined, { hour: '2-digit', minute: '2-digit' })
    const msg: Message = {
      id: `m${Date.now()}`,
      chatId,
      senderId: CURRENT_USER_ID,
      text: trimmed,
      timestamp: time,
      read: true,
    }
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, msg],
      chats: prev.chats.map(c =>
        c.id === chatId ? { ...c, lastMessage: trimmed, lastMessageTime: time, unread: 0 } : c
      ),
    }))
  }, [])

  const startChat = useCallback((userId: string): string => {
    if (userId === CURRENT_USER_ID) return ''

    const existing = state.chats.find(
      c => c.participantIds.includes(userId) && c.participantIds.includes(CURRENT_USER_ID),
    )
    if (existing) return existing.id

    const chatId = `c${Date.now()}`
    const newChat: Chat = {
      id: chatId,
      participantIds: [CURRENT_USER_ID, userId],
      unread: 0,
    }
    setState(prev => {
      const dup = prev.chats.find(
        c => c.participantIds.includes(userId) && c.participantIds.includes(CURRENT_USER_ID),
      )
      if (dup) return prev
      return { ...prev, chats: [newChat, ...prev.chats] }
    })
    return chatId
  }, [state.chats])

  const markChatRead = useCallback((chatId: string) => {
    setState(prev => ({
      ...prev,
      chats: prev.chats.map(c => c.id === chatId ? { ...c, unread: 0 } : c),
      messages: prev.messages.map(m =>
        m.chatId === chatId && m.senderId !== CURRENT_USER_ID ? { ...m, read: true } : m
      ),
    }))
  }, [])

  const updateProfile = useCallback((updates: Partial<User>) => {
    setState(prev => ({
      ...prev,
      myProfile: migrateProfile({ ...prev.myProfile, ...updates }),
    }))
  }, [])

  const updateDog = useCallback((updates: Partial<User['dog']>) => {
    setState(prev => ({
      ...prev,
      myProfile: migrateProfile({
        ...prev.myProfile,
        dog: { ...prev.myProfile.dog, ...updates },
      }),
    }))
  }, [])

  const addInterest = useCallback((interest: string) => {
    setState(prev => {
      if (prev.myProfile.interests.includes(interest)) return prev
      return {
        ...prev,
        myProfile: {
          ...prev.myProfile,
          interests: [...prev.myProfile.interests, interest],
        },
      }
    })
  }, [])

  const removeInterest = useCallback((interest: string) => {
    setState(prev => ({
      ...prev,
      myProfile: {
        ...prev.myProfile,
        interests: prev.myProfile.interests.filter(i => i !== interest),
      },
    }))
  }, [])

  const addLanguage = useCallback((language: string) => {
    setState(prev => {
      if (prev.myProfile.languages.includes(language)) return prev
      return {
        ...prev,
        myProfile: {
          ...prev.myProfile,
          languages: [...prev.myProfile.languages, language],
        },
      }
    })
  }, [])

  const removeLanguage = useCallback((language: string) => {
    setState(prev => ({
      ...prev,
      myProfile: {
        ...prev.myProfile,
        languages: prev.myProfile.languages.filter(l => l !== language),
      },
    }))
  }, [])

  const addShort = useCallback((data: Omit<VibeShort, 'id' | 'views'> & { videoUrl?: string }) => {
    const videoUrl = data.videoUrl && isAllowedShortVideoUrl(data.videoUrl)
      ? data.videoUrl
      : getClip(0).url
    const short: VibeShort = {
      ...data,
      id: `s${Date.now()}`,
      views: '1',
      videoUrl,
      dogLabel: data.dogLabel ?? state.myProfile.dog.name,
    }
    setState(prev => ({ ...prev, shorts: mergeShorts([short, ...prev.shorts]) }))
    return short
  }, [state.myProfile.dog.name])

  const likeShort = useCallback((shortId: string) => {
    setState(prev => ({
      ...prev,
      shorts: prev.shorts.map(s => {
        if (s.id !== shortId) return s
        const n = parseInt(s.views.replace(/\D/g, ''), 10) || 0
        return { ...s, views: `${n + 1}` }
      }),
    }))
  }, [])

  const getShortsForUser = useCallback((userId: string) => {
    return state.shorts.filter(s => s.userId === userId)
  }, [state.shorts])

  return {
    contacts: state.contacts,
    chats: state.chats,
    messages: state.messages,
    ratings: state.ratings,
    shorts: state.shorts,
    myProfile: state.myProfile,
    allUsers: mockUsers,
    getUser,
    getUserRating,
    getMyRatingFor,
    addContact,
    removeContact,
    isContact,
    rateUser,
    sendMessage,
    startChat,
    markChatRead,
    updateProfile,
    updateDog,
    addInterest,
    removeInterest,
    addLanguage,
    removeLanguage,
    addShort,
    likeShort,
    getShortsForUser,
  }
}