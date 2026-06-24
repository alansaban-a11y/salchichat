import { describe, expect, it } from 'vitest'
import { DISCOVER_CHIPS } from './discoverConstants'
import { mockUsers } from './mockData'
import {
  dedupeShortsByVideoUrl,
  ensureUniqueShortVideos,
  getAllShorts,
  getShortsForChip,
  getShortsForUser,
  mergeShorts,
} from './shortsData'
import { isAllowedShortVideoUrl } from './dachshundVideos'

describe('shortsData', () => {
  it('every default short references a known mock user or me', () => {
    const ids = new Set(mockUsers.map(u => u.id))
    for (const short of getAllShorts()) {
      expect(ids.has(short.userId) || short.userId === 'me').toBe(true)
    }
  })

  it('mergeShorts keeps user uploads and refreshes stock shorts', () => {
    const userShort = {
      id: 's9999999999',
      chip: 'all' as const,
      title: 'Test',
      username: 'Yo',
      userId: 'me',
      views: '1',
      gradient: 'linear-gradient(#000,#111)',
      videoUrl: 'blob:http://localhost/fake',
    }
    const merged = mergeShorts([userShort])
    expect(merged.some(s => s.id === userShort.id)).toBe(true)
    expect(merged.some(s => s.id === 'all-s1')).toBe(true)
  })

  it('getShortsForUser returns shorts for users with content', () => {
    const all = getAllShorts()
    const withShorts = mockUsers.find(u => getShortsForUser(all, u.id).length > 0)
    expect(withShorts).toBeDefined()
  })

  it('assigns unique video urls per chip carousel (no repeats within chip)', () => {
    for (const chip of DISCOVER_CHIPS) {
      const shorts = getShortsForChip(chip.id)
      const urls = shorts.map(s => s.videoUrl).filter(Boolean)
      expect(new Set(urls).size).toBe(urls.length)
    }
  })

  it('never repeats a video url globally across default shorts', () => {
    const urls = getAllShorts().map(s => s.videoUrl).filter(Boolean)
    expect(new Set(urls).size).toBe(urls.length)
    expect(urls.length).toBeGreaterThan(28)
  })

  it('dedupeShortsByVideoUrl keeps first occurrence only', () => {
    const a = getShortsForChip('all')[0]
    const b = { ...getShortsForChip('playdates')[0], id: 'dup-test' }
    const duped = dedupeShortsByVideoUrl([a, { ...a, id: 'dup-2' }, b])
    expect(duped).toHaveLength(2)
    expect(duped[0].id).toBe(a.id)
  })

  it('ensureUniqueShortVideos reassigns duplicate urls', () => {
    const base = getShortsForChip('all').slice(0, 2)
    const withDup = [base[0], { ...base[0], id: 'forced-dup', title: 'Dup' }]
    const fixed = ensureUniqueShortVideos(withDup)
    expect(new Set(fixed.map(s => s.videoUrl)).size).toBe(fixed.length)
  })

  it('replaces invalid persisted video urls with dachshund stock', () => {
    const bad = {
      id: 's8888888888',
      chip: 'all' as const,
      title: 'Bad',
      username: 'Yo',
      userId: 'me',
      views: '1',
      gradient: 'linear-gradient(#000,#111)',
      videoUrl: 'https://example.com/not-dachshund.mp4',
    }
    const merged = mergeShorts([bad])
    const fixed = merged.find(s => s.id === bad.id)!
    expect(isAllowedShortVideoUrl(fixed.videoUrl)).toBe(true)
  })
})