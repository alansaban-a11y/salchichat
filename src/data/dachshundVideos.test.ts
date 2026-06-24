import { describe, expect, it } from 'vitest'
import { DACHSHUND_CLIPS, DACHSHUND_VIDEO_URLS, getClipsForChip, isAllowedShortVideoUrl } from './dachshundVideos'
import { getAllShorts } from './shortsData'

const BLOCKED_PEXELS_IDS = new Set([
  6953364, 6953359, 6953363, 6953358, 6953284, 6953288, 6953352, 6953357, 6953355,
])

describe('dachshundVideos', () => {
  it('uses only verified dachshund Pexels clips', () => {
    expect(DACHSHUND_CLIPS.length).toBeGreaterThanOrEqual(28)
    for (const clip of DACHSHUND_CLIPS) {
      expect(clip.url).toMatch(/^https:\/\/videos\.pexels\.com\/video-files\//)
      expect(BLOCKED_PEXELS_IDS.has(clip.pexelsId)).toBe(false)
    }
  })

  it('allows blob uploads and blocks unknown stock urls', () => {
    expect(isAllowedShortVideoUrl('blob:http://localhost/abc')).toBe(true)
    expect(isAllowedShortVideoUrl('https://videos.pexels.com/video-files/6953364/6953364-sd_540_960_25fps.mp4')).toBe(false)
    expect(isAllowedShortVideoUrl(DACHSHUND_CLIPS[0].url)).toBe(true)
  })

  it('getClipsForChip partitions clips globally without overlap', () => {
    const seen = new Set<string>()
    for (let i = 0; i < 14; i++) {
      const clips = getClipsForChip(i)
      for (const clip of clips) {
        expect(seen.has(clip.url)).toBe(false)
        seen.add(clip.url)
      }
    }
    expect(seen.size).toBe(DACHSHUND_CLIPS.length)
  })

  it('assigns dachshund urls to every default short', () => {
    const shorts = getAllShorts()
    expect(shorts.length).toBeGreaterThan(0)
    for (const short of shorts) {
      if (!short.videoUrl) continue
      expect(DACHSHUND_VIDEO_URLS.has(short.videoUrl)).toBe(true)
    }
  })
})