import { describe, it, expect } from 'vitest'
import { parseWorldSearch, filterByWorldSearch, matchesUserSearch } from './search'
import type { User } from '../types'

const sampleUser: User = {
  id: 'u11',
  name: 'Diego Fernández',
  avatar: '🧑',
  bio: 'Playdates en BA',
  country: 'Argentina',
  countryCode: 'ar',
  countryFlag: '🇦🇷',
  region: 'América',
  city: 'Buenos Aires',
  languages: ['Español', 'Inglés'],
  interests: ['Playdates', 'Paseos en parque', 'Memes salchicheros'],
  online: true,
  memberSince: '2025-04-01',
  dog: {
    name: 'Milonga',
    avatar: '💃',
    size: 'standard',
    color: 'rojo',
    age: 2,
    weight: 7.1,
    sex: 'hembra',
    vaccinated: true,
  },
}

describe('parseWorldSearch', () => {
  it('detects Buenos Aires and playdates from default query', () => {
    const r = parseWorldSearch('Busco dueños de salchichas en Buenos Aires para playdates')
    expect(r.countries).toContain('Argentina')
    expect(r.interests).toContain('playdates')
    expect(r.chipHint).toBe('playdates')
  })
})

describe('filterByWorldSearch', () => {
  it('filters by country', () => {
    const criteria = parseWorldSearch('dueños en Argentina')
    const result = filterByWorldSearch([sampleUser], criteria)
    expect(result).toHaveLength(1)
  })
})

describe('matchesUserSearch', () => {
  it('matches by owner name', () => {
    expect(matchesUserSearch(sampleUser, 'diego')).toBe(true)
    expect(matchesUserSearch(sampleUser, 'zzz')).toBe(false)
  })

  it('matches by dog name', () => {
    expect(matchesUserSearch(sampleUser, 'milonga')).toBe(true)
  })
})