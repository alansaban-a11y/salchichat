import { describe, expect, it } from 'vitest'
import { mockUsers, currentUser } from '../data/mockData'
import { applyDiscoverFilters, type DiscoverFilterInput } from './useDiscoverFilters'

function filterUsers(overrides: Partial<DiscoverFilterInput> = {}) {
  const input = {
    users: mockUsers,
    myProfile: currentUser,
    searchQuery: '',
    activeChip: 'all' as const,
    filterCountry: '',
    worldCriteria: null,
    subTab: 'recommended' as const,
    sortBy: 'rating' as const,
    getUserRating: () => ({ average: 0, count: 0 }),
    ...overrides,
  }
  return applyDiscoverFilters(input)
}

describe('useDiscoverFilters', () => {
  it('returns users for default discover view', () => {
    const result = filterUsers()
    expect(result.length).toBeGreaterThan(0)
  })

  it('filters by search query', () => {
    const target = mockUsers[0]
    const result = filterUsers({ searchQuery: target.name.split(' ')[0] })
    expect(result.some(r => r.user.id === target.id)).toBe(true)
  })

  it('filters by country', () => {
    const country = mockUsers[0].country
    const result = filterUsers({ filterCountry: country })
    expect(result.every(r => r.user.country === country)).toBe(true)
  })

  it('filters by chip playdates', () => {
    const all = filterUsers({ activeChip: 'all' })
    const playdates = filterUsers({ activeChip: 'playdates' })
    expect(playdates.length).toBeLessThanOrEqual(all.length)
  })

  it('high_match subtab only keeps 90%+ matches', () => {
    const result = filterUsers({ subTab: 'high_match' })
    expect(result.every(r => r.match >= 90)).toBe(true)
  })
})