import type { DachshundColor, DachshundSize } from '../types'

export interface DachshundClip {
  /** Pexels video id — slug debe incluir "dachshund" o serie verificada de teckels */
  pexelsId: number
  url: string
  size: DachshundSize
  color: DachshundColor
  label: string
}

const SIZE_LABELS: Record<DachshundSize, string> = {
  mini: 'Mini',
  standard: 'Standard',
  kaninchen: 'Kaninchen',
}

const COLOR_LABELS: Record<DachshundColor, string> = {
  rojo: 'rojo',
  negro: 'negro',
  chocolate: 'chocolate',
  dapple: 'dapple',
  arlequin: 'arlequín',
  crema: 'crema',
  atigrado: 'atigrado',
}

/**
 * Pool curado: solo escenas visualmente distintas (sin la serie 695328x repetida).
 * Orden intercalado: cachorros → outdoor → indoor → pelo largo → patio…
 */
export const DACHSHUND_CLIPS: DachshundClip[] = [
  { pexelsId: 3042471, url: 'https://videos.pexels.com/video-files/3042471/3042471-sd_640_360_30fps.mp4', size: 'mini', color: 'rojo', label: 'Cachorro salchi rojo' },
  { pexelsId: 9851524, url: 'https://videos.pexels.com/video-files/9851524/9851524-sd_640_360_30fps.mp4', size: 'standard', color: 'rojo', label: 'Salchi corriendo en el prado' },
  { pexelsId: 6953362, url: 'https://videos.pexels.com/video-files/6953362/6953362-hd_1080_1920_25fps.mp4', size: 'standard', color: 'chocolate', label: 'Salchi chocolate en el sofá' },
  { pexelsId: 37254244, url: 'https://videos.pexels.com/video-files/37254244/15782023_1080_1920_24fps.mp4', size: 'kaninchen', color: 'rojo', label: 'Salchi tomando sol afuera' },
  { pexelsId: 3042472, url: 'https://videos.pexels.com/video-files/3042472/3042472-sd_640_360_30fps.mp4', size: 'mini', color: 'negro', label: 'Cachorro salchi negro' },
  { pexelsId: 7682691, url: 'https://videos.pexels.com/video-files/7682691/7682691-sd_640_360_25fps.mp4', size: 'standard', color: 'negro', label: 'Salchi negro y fuego' },
  { pexelsId: 6953022, url: 'https://videos.pexels.com/video-files/6953022/6953022-hd_1080_1920_25fps.mp4', size: 'standard', color: 'dapple', label: 'Salchi dapple caminando' },
  { pexelsId: 37554395, url: 'https://videos.pexels.com/video-files/37554395/15913140_1080_1920_30fps.mp4', size: 'standard', color: 'rojo', label: 'Salchi jugando al aire libre' },
  { pexelsId: 3042473, url: 'https://videos.pexels.com/video-files/3042473/3042473-sd_640_360_30fps.mp4', size: 'mini', color: 'chocolate', label: 'Salchi frente al espejo' },
  { pexelsId: 37254246, url: 'https://videos.pexels.com/video-files/37254246/15782065_1080_1920_24fps.mp4', size: 'standard', color: 'negro', label: 'Salchi en el porche soleado' },
  { pexelsId: 10660961, url: 'https://videos.pexels.com/video-files/10660961/10660961-hd_1080_1920_30fps.mp4', size: 'mini', color: 'arlequin', label: 'Salchi mordiendo la correa' },
  { pexelsId: 18018809, url: 'https://videos.pexels.com/video-files/18018809/18018809-hd_1080_1920_60fps.mp4', size: 'mini', color: 'dapple', label: 'Mini salchis en la cama' },
  { pexelsId: 3042474, url: 'https://videos.pexels.com/video-files/3042474/3042474-sd_640_360_30fps.mp4', size: 'mini', color: 'crema', label: 'Salchi crema jugando' },
  { pexelsId: 37254249, url: 'https://videos.pexels.com/video-files/37254249/15782035_1080_1920_24fps.mp4', size: 'mini', color: 'rojo', label: 'Salchi en el patio' },
  { pexelsId: 7682692, url: 'https://videos.pexels.com/video-files/7682692/7682692-sd_640_360_25fps.mp4', size: 'mini', color: 'atigrado', label: 'Salchi atigrado mini' },
  { pexelsId: 18019145, url: 'https://videos.pexels.com/video-files/18019145/18019145-hd_1080_1920_60fps.mp4', size: 'standard', color: 'arlequin', label: 'Salchis de pelo largo' },
  { pexelsId: 37563828, url: 'https://videos.pexels.com/video-files/37563828/15917245_1080_1920_24fps.mp4', size: 'kaninchen', color: 'chocolate', label: 'Salchi tranquilo en la ventana' },
  { pexelsId: 37205946, url: 'https://videos.pexels.com/video-files/37205946/15760943_960_540_24fps.mp4', size: 'standard', color: 'atigrado', label: 'Salchis en el balcón' },
  { pexelsId: 7682693, url: 'https://videos.pexels.com/video-files/7682693/7682693-sd_640_360_25fps.mp4', size: 'kaninchen', color: 'negro', label: 'Salchi kaninchen negro' },
  { pexelsId: 37254247, url: 'https://videos.pexels.com/video-files/37254247/15782047_1080_1920_24fps.mp4', size: 'kaninchen', color: 'crema', label: 'Salchi durmiendo al sol' },
  { pexelsId: 7682701, url: 'https://videos.pexels.com/video-files/7682701/7682701-sd_640_360_25fps.mp4', size: 'standard', color: 'atigrado', label: 'Salchi atigrado de cerca' },
  { pexelsId: 37254245, url: 'https://videos.pexels.com/video-files/37254245/15782069_960_540_24fps.mp4', size: 'standard', color: 'crema', label: 'Salchi crema en la silla' },
  { pexelsId: 4870186, url: 'https://videos.pexels.com/video-files/4870186/4870186-sd_640_360_30fps.mp4', size: 'mini', color: 'rojo', label: 'Salchi paseando' },
  { pexelsId: 4870188, url: 'https://videos.pexels.com/video-files/4870188/4870188-sd_640_360_30fps.mp4', size: 'standard', color: 'negro', label: 'Salchi explorando' },
  { pexelsId: 4107001, url: 'https://videos.pexels.com/video-files/4107001/4107001-sd_640_360_30fps.mp4', size: 'kaninchen', color: 'chocolate', label: 'Salchi curioso' },
  { pexelsId: 3077158, url: 'https://videos.pexels.com/video-files/3077158/3077158-sd_640_360_30fps.mp4', size: 'mini', color: 'dapple', label: 'Salchi en el jardín' },
  { pexelsId: 11273630, url: 'https://videos.pexels.com/video-files/11273630/11273630-sd_640_360_25fps.mp4', size: 'standard', color: 'crema', label: 'Salchi relajado' },
  { pexelsId: 7515838, url: 'https://videos.pexels.com/video-files/7515838/7515838-sd_640_360_30fps.mp4', size: 'mini', color: 'atigrado', label: 'Salchi juguetón' },
  { pexelsId: 6953348, url: 'https://videos.pexels.com/video-files/6953348/6953348-hd_1080_1920_25fps.mp4', size: 'standard', color: 'rojo', label: 'Salchi de perfil' },
  { pexelsId: 6953360, url: 'https://videos.pexels.com/video-files/6953360/6953360-hd_1080_1920_25fps.mp4', size: 'kaninchen', color: 'arlequin', label: 'Salchi en movimiento' },
  { pexelsId: 6953439, url: 'https://videos.pexels.com/video-files/6953439/6953439-hd_1080_1920_25fps.mp4', size: 'mini', color: 'chocolate', label: 'Salchi atento' },
]

export const DACHSHUND_VIDEO_URLS = new Set(DACHSHUND_CLIPS.map(c => c.url))

export function isAllowedShortVideoUrl(url: string): boolean {
  if (!url) return false
  if (url.startsWith('blob:')) return true
  return DACHSHUND_VIDEO_URLS.has(url)
}

export function clipLabel(clip: DachshundClip): string {
  return `${SIZE_LABELS[clip.size]} ${COLOR_LABELS[clip.color]}`
}

export const SHORTS_PER_CHIP = 8
export const DISCOVER_CHIP_COUNT = 14

export function getClip(index: number): DachshundClip {
  return DACHSHUND_CLIPS[index % DACHSHUND_CLIPS.length]
}

/** Slots con video por chip (sin repetir URLs en todo el catálogo). */
export function videoSlotsForChip(chipIndex: number, chipCount = DISCOVER_CHIP_COUNT): number {
  const total = DACHSHUND_CLIPS.length
  const allSlots = Math.min(SHORTS_PER_CHIP, total)
  if (chipIndex === 0) return allSlots
  const remaining = Math.max(0, total - allSlots)
  const otherChips = chipCount - 1
  const base = Math.floor(remaining / otherChips)
  const extra = remaining % otherChips
  return Math.min(SHORTS_PER_CHIP, base + (chipIndex - 1 < extra ? 1 : 0))
}

/** Round-robin global: cada chip recibe clips espaciados, nunca el mismo bloque visual. */
function buildChipClipSchedule(): DachshundClip[][] {
  const schedule: DachshundClip[][] = Array.from({ length: DISCOVER_CHIP_COUNT }, () => [])
  const used = new Set<string>()
  let cursor = 0
  const maxPasses = DACHSHUND_CLIPS.length * DISCOVER_CHIP_COUNT

  while (cursor < maxPasses) {
    let assigned = false
    for (let c = 0; c < DISCOVER_CHIP_COUNT; c++) {
      if (schedule[c].length >= videoSlotsForChip(c)) continue
      const clip = DACHSHUND_CLIPS[cursor % DACHSHUND_CLIPS.length]
      cursor += 1
      if (used.has(clip.url)) continue
      used.add(clip.url)
      schedule[c].push(clip)
      assigned = true
    }
    if (!assigned && schedule.every((s, i) => s.length >= videoSlotsForChip(i))) break
  }
  return schedule
}

const CHIP_CLIP_SCHEDULE = buildChipClipSchedule()

export function getClipsForChip(chipIndex: number): DachshundClip[] {
  return CHIP_CLIP_SCHEDULE[chipIndex] ?? []
}