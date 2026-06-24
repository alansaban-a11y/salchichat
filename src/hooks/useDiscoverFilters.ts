import { useMemo } from 'react'
import type { User } from '../types'
import { matchesUserSearch, parseWorldSearch, filterByWorldSearch } from '../utils/search'
import { calcMatchScore } from '../utils/match'
import { CHIP_FILTERS, type DiscoverChipId, type DiscoverSubTabId, type SortOptionId } from '../data/discoverConstants'
import { USERS_WITH_SHORTS } from '../data/shortsData'

export interface DiscoverFilterInput {
  users: User[]
  myProfile: User
  searchQuery: string
  activeChip: DiscoverChipId
  filterCountry: string
  worldCriteria: ReturnType<typeof parseWorldSearch> | null
  subTab: DiscoverSubTabId
  sortBy: SortOptionId
  getUserRating: (id: string) => { average: number; count: number }
}

export function applyDiscoverFilters({
  users, myProfile, searchQuery, activeChip, filterCountry, worldCriteria, subTab, sortBy, getUserRating,
}: DiscoverFilterInput) {
  let result = users.filter(CHIP_FILTERS[activeChip] ?? (() => true))

  if (filterCountry) {
    result = result.filter(u => u.country === filterCountry)
  }

  if (worldCriteria) {
    result = filterByWorldSearch(result, worldCriteria)
  }

  if (searchQuery.trim()) {
    result = result.filter(u => matchesUserSearch(u, searchQuery))
  }

  const withMeta = result.map(user => ({
    user,
    match: calcMatchScore(myProfile, user),
    rating: getUserRating(user.id),
  }))

  let filtered = withMeta

  switch (subTab) {
    case 'shorts_trending':
      filtered = [...filtered].sort((a, b) => {
        const aHas = USERS_WITH_SHORTS.has(a.user.id) ? 1 : 0
        const bHas = USERS_WITH_SHORTS.has(b.user.id) ? 1 : 0
        if (bHas !== aHas) return bHas - aHas
        return b.match - a.match
      })
      break
    case 'high_match':
      filtered = filtered.filter(x => x.match >= 90)
      break
    case 'new':
      filtered = filtered.filter(x => x.user.memberSince >= '2025-05-01')
      break
    case 'playdates_ba':
      filtered = filtered.filter(x =>
        x.user.city === 'Buenos Aires' ||
        x.user.interests.some(i => /playdate/i.test(i))
      )
      break
    default:
      break
  }

  filtered.sort((a, b) => {
    if (sortBy === 'active') {
      if (a.user.online !== b.user.online) return a.user.online ? -1 : 1
    }
    if (sortBy === 'interests' || subTab === 'recommended') {
      if (b.match !== a.match) return b.match - a.match
    }
    if (sortBy === 'rating' || subTab === 'rating') {
      if (b.rating.average !== a.rating.average) return b.rating.average - a.rating.average
    }
    return b.match - a.match
  })

  return filtered
}

export function useDiscoverFilters(input: DiscoverFilterInput) {
  return useMemo(() => applyDiscoverFilters(input), [
    input.users, input.myProfile, input.searchQuery, input.activeChip,
    input.filterCountry, input.worldCriteria, input.subTab, input.sortBy, input.getUserRating,
  ])
}