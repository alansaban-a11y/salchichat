import type { DiscoverChipId } from './discoverConstants'
import { DISCOVER_CHIPS } from './discoverConstants'
import { DACHSHUND_CLIPS, getClip, getClipsForChip, isAllowedShortVideoUrl } from './dachshundVideos'

export interface VibeShort {
  id: string
  chip: DiscoverChipId
  title: string
  username: string
  userId: string
  views: string
  gradient: string
  videoUrl: string
  dogLabel?: string
}

const GRADIENTS = [
  'linear-gradient(160deg, #5C3D2E 0%, #2A1810 100%)',
  'linear-gradient(160deg, #8B4513 0%, #3D2314 100%)',
  'linear-gradient(160deg, #D4A017 0%, #6B4E0A 100%)',
  'linear-gradient(160deg, #C41E3A 0%, #5C0F1A 100%)',
  'linear-gradient(160deg, #4A7C3F 0%, #1A3015 100%)',
  'linear-gradient(160deg, #A0522D 0%, #4A2511 100%)',
  'linear-gradient(160deg, #CD853F 0%, #5C3A1A 100%)',
  'linear-gradient(160deg, #8B0000 0%, #3D0A0A 100%)',
] as const

type ShortTheme = { title: string; username: string; userId: string; views: string }

const CHIP_THEMES: Record<DiscoverChipId, ShortTheme[]> = {
  all: [
    { title: 'Salchichas más traviesas del mes 🌭', username: 'Diego Fernández', userId: 'u11', views: '42.1K' },
    { title: 'Mi salchi pidiendo comida a las 3am', username: 'Yuki Tanaka', userId: 'u3', views: '38.4K' },
    { title: 'Posición imposible nivel salchicha', username: 'Zara Patel', userId: 'u15', views: '35.7K' },
    { title: 'Playdate épico con 12 teckels 🐾', username: 'Sofía García', userId: 'u1', views: '31.2K' },
    { title: 'Cuando tu salchi descubre el sofá', username: 'James Wilson', userId: 'u2', views: '28.9K' },
    { title: 'Ladrido de aprobación ✅', username: 'Amara Okafor', userId: 'u4', views: '25.5K' },
    { title: 'Salchi content = vida contenta', username: 'Isabella Rossi', userId: 'u6', views: '22.8K' },
    { title: 'La pandilla salchichera reunida', username: 'Carlos Mendes', userId: 'u7', views: '19.3K' },
  ],
  playdates: [
    { title: '8 salchis corriendo en círculo 🌀', username: 'Sofía García', userId: 'u1', views: '45.2K' },
    { title: 'Playdate en Bosques de Palermo', username: 'Diego Fernández', userId: 'u11', views: '36.8K' },
    { title: 'Primera vez en parque canino 🌳', username: 'Mei Lin', userId: 'u12', views: '29.1K' },
    { title: 'Salchis haciendo amigos nuevos', username: 'Amara Okafor', userId: 'u4', views: '24.6K' },
    { title: 'Domingo de salchis en Barcelona', username: 'Sofía García', userId: 'u1', views: '21.3K' },
    { title: 'Cuando llega el grupo WhatsApp', username: 'Diego Fernández', userId: 'u11', views: '18.7K' },
    { title: 'Mini vs standard: quién gana?', username: 'Yuki Tanaka', userId: 'u3', views: '16.4K' },
    { title: 'Post-playdate nap time 😴', username: 'Carlos Mendes', userId: 'u7', views: '14.2K' },
  ],
  health: [
    { title: 'Señales de hernia de disco ⚠️', username: 'Emma Thompson', userId: 'u10', views: '52.3K' },
    { title: 'Rampas vs escaleras: salvá su espalda', username: 'James Wilson', userId: 'u2', views: '41.0K' },
    { title: 'Control de peso para salchis', username: 'Lucas Müller', userId: 'u5', views: '33.5K' },
    { title: 'Ejercicios seguros para teckels', username: 'Priya Sharma', userId: 'u8', views: '28.2K' },
    { title: 'Cuándo ir al vet urgente', username: 'Emma Thompson', userId: 'u10', views: '24.8K' },
    { title: 'Obesidad: el enemigo del salchi', username: 'Lucas Müller', userId: 'u5', views: '21.1K' },
    { title: 'Fisioterapia para senior 🐾', username: 'Emma Thompson', userId: 'u10', views: '18.9K' },
    { title: 'Vacunas al día: checklist', username: 'Zara Patel', userId: 'u15', views: '15.6K' },
  ],
  training: [
    { title: 'Sentado en 5 minutos 🎓', username: 'Carlos Mendes', userId: 'u7', views: '38.7K' },
    { title: 'Recall perfecto en parque', username: 'Priya Sharma', userId: 'u8', views: '32.4K' },
    { title: 'No cavar el jardín (tutorial)', username: 'James Wilson', userId: 'u2', views: '27.9K' },
    { title: 'Socialización cachorro 101', username: 'Mei Lin', userId: 'u12', views: '23.5K' },
    { title: 'Dejar de ladrar a la puerta', username: 'Carlos Mendes', userId: 'u7', views: '20.2K' },
    { title: 'Paseo sin tirar de la correa', username: 'Diego Fernández', userId: 'u11', views: '17.8K' },
    { title: 'Truco: dar la patita 🐾', username: 'Yuki Tanaka', userId: 'u3', views: '15.3K' },
    { title: 'Crate training para salchis', username: 'Priya Sharma', userId: 'u8', views: '13.1K' },
  ],
  barf: [
    { title: 'Receta BARF para mini salchi 🥩', username: 'Lucas Müller', userId: 'u5', views: '44.6K' },
    { title: 'Calculadora de ración explicada', username: 'Priya Sharma', userId: 'u8', views: '37.2K' },
    { title: 'Batch cooking para 1 semana', username: 'Lucas Müller', userId: 'u5', views: '30.8K' },
    { title: 'Qué NO darle a tu teckel', username: 'Emma Thompson', userId: 'u10', views: '26.4K' },
    { title: 'Transición de pellet a BARF', username: 'Priya Sharma', userId: 'u8', views: '22.0K' },
    { title: 'Huesos carnosos: sí o no?', username: 'Lucas Müller', userId: 'u5', views: '19.5K' },
    { title: 'Dieta para salchi con sobrepeso', username: 'Lucas Müller', userId: 'u5', views: '16.7K' },
    { title: 'Snack saludable casero', username: 'Sofía García', userId: 'u1', views: '14.4K' },
  ],
  memes: [
    { title: 'Salchi cuando escucha "paseo"', username: 'Olivier Dubois', userId: 'u14', views: '67.8K' },
    { title: 'Long dog problems 😂', username: 'Yuki Tanaka', userId: 'u3', views: '58.3K' },
    { title: 'Wiener dog energy activada', username: 'James Wilson', userId: 'u2', views: '49.1K' },
    { title: 'Cuando ves una ardilla 🐿️', username: 'Diego Fernández', userId: 'u11', views: '41.6K' },
    { title: 'Salchicha o hot dog? debate', username: 'Amara Okafor', userId: 'u4', views: '36.2K' },
    { title: 'Zoomies a las 2am', username: 'Zara Patel', userId: 'u15', views: '31.8K' },
    { title: 'El salchi es jefe de la casa', username: 'Isabella Rossi', userId: 'u6', views: '28.4K' },
    { title: 'Reacción al ver comida', username: 'Lucas Müller', userId: 'u5', views: '24.9K' },
  ],
  travel: [
    { title: 'Road trip con 2 salchis 🚗', username: 'Diego Fernández', userId: 'u11', views: '35.4K' },
    { title: 'Salchi en el avión: tips', username: 'Fatima Al-Rashid', userId: 'u13', views: '29.7K' },
    { title: 'Hotel pet-friendly review', username: 'Ahmed Hassan', userId: 'u9', views: '25.3K' },
    { title: 'Mochila para teckel viajero', username: 'Yuki Tanaka', userId: 'u3', views: '21.8K' },
    { title: 'Playa con salchi: cuidados', username: 'Sofía García', userId: 'u1', views: '18.6K' },
    { title: 'Pasaporte europeo para perros', username: 'Lucas Müller', userId: 'u5', views: '16.2K' },
    { title: 'Tokio con kaninchen 🗼', username: 'Yuki Tanaka', userId: 'u3', views: '14.0K' },
    { title: 'Dubái heat + salchi = ?', username: 'Fatima Al-Rashid', userId: 'u13', views: '12.5K' },
  ],
  costumes: [
    { title: 'Mejores disfraces Halloween 🎃', username: 'Isabella Rossi', userId: 'u6', views: '48.9K' },
    { title: 'Salchi hot dog meta disfraz', username: 'James Wilson', userId: 'u2', views: '42.3K' },
    { title: 'DIY disfraz de superhéroe', username: 'Isabella Rossi', userId: 'u6', views: '35.7K' },
    { title: 'Fashion week salchichera', username: 'Fatima Al-Rashid', userId: 'u13', views: '29.4K' },
    { title: 'Disfraz de banana 🍌', username: 'Yuki Tanaka', userId: 'u3', views: '24.1K' },
    { title: 'Navidad: salchi reno', username: 'Olivier Dubois', userId: 'u14', views: '20.8K' },
    { title: 'Cosplay de Sonic (salchi)', username: 'Carlos Mendes', userId: 'u7', views: '18.2K' },
    { title: 'Voto: mejor disfraz 2026', username: 'Sofía García', userId: 'u1', views: '15.9K' },
  ],
  stairs: [
    { title: 'Salchi vs escalera: round 1 🪜', username: 'Olivier Dubois', userId: 'u14', views: '72.5K' },
    { title: 'Baguette prefiere la rampa', username: 'Olivier Dubois', userId: 'u14', views: '61.2K' },
    { title: 'Cómo enseñar a usar rampas', username: 'James Wilson', userId: 'u2', views: '38.8K' },
    { title: 'Escalera mecánica = terror', username: 'Olivier Dubois', userId: 'u14', views: '33.4K' },
    { title: 'DIY rampa de cartón', username: 'James Wilson', userId: 'u2', views: '27.6K' },
    { title: 'Subir escaleras: NUNCA', username: 'Emma Thompson', userId: 'u10', views: '24.3K' },
    { title: 'Frank conquista 3 escalones', username: 'James Wilson', userId: 'u2', views: '21.0K' },
    { title: 'Lift carry technique 101', username: 'Priya Sharma', userId: 'u8', views: '18.5K' },
  ],
  puppies: [
    { title: 'Primer día en casa 🍼', username: 'Mei Lin', userId: 'u12', views: '41.3K' },
    { title: 'Dumpling aprende a caminar', username: 'Mei Lin', userId: 'u12', views: '36.7K' },
    { title: 'Socialización con adultos', username: 'Zara Patel', userId: 'u15', views: '30.2K' },
    { title: 'Cachorro vs juguete grande', username: 'Mei Lin', userId: 'u12', views: '26.8K' },
    { title: 'Milonga de bebé 💕', username: 'Diego Fernández', userId: 'u11', views: '23.4K' },
    { title: 'Primer baño épico', username: 'Zara Patel', userId: 'u15', views: '20.1K' },
    { title: 'Hipo de cachorro salchi', username: 'Mei Lin', userId: 'u12', views: '17.6K' },
    { title: 'Tamaño kaninchen real', username: 'Yuki Tanaka', userId: 'u3', views: '15.2K' },
  ],
  breeding: [
    { title: 'Cruza responsable: guía', username: 'Fatima Al-Rashid', userId: 'u13', views: '28.4K' },
    { title: 'Busco novio mini chocolate', username: 'Fatima Al-Rashid', userId: 'u13', views: '24.1K' },
    { title: 'Tests genéticos obligatorios', username: 'Emma Thompson', userId: 'u10', views: '21.7K' },
    { title: 'Hembra roja busca pareja', username: 'Sofía García', userId: 'u1', views: '18.9K' },
    { title: 'Cachorros disponibles BA', username: 'Diego Fernández', userId: 'u11', views: '16.3K' },
    { title: 'Ética en cría de teckels', username: 'Emma Thompson', userId: 'u10', views: '14.8K' },
    { title: 'Pedigree vs sin pedigree', username: 'Fatima Al-Rashid', userId: 'u13', views: '12.6K' },
    { title: 'Preparación pre-cruce', username: 'Sofía García', userId: 'u1', views: '11.0K' },
  ],
  parks: [
    { title: 'Paseo matutino en el parque 🌅', username: 'Diego Fernández', userId: 'u11', views: '32.6K' },
    { title: 'Sniffari de 45 minutos', username: 'Sofía García', userId: 'u1', views: '28.3K' },
    { title: 'Lluvia + salchi + impermeable', username: 'Olivier Dubois', userId: 'u14', views: '24.7K' },
    { title: 'Cavando hoyo en la arena', username: 'Amara Okafor', userId: 'u4', views: '21.4K' },
    { title: 'Running con teckel (cuidado)', username: 'Carlos Mendes', userId: 'u7', views: '18.8K' },
    { title: 'Parque nuevo descubierto', username: 'James Wilson', userId: 'u2', views: '16.5K' },
    { title: 'Atardecer con salchi 🌇', username: 'Ahmed Hassan', userId: 'u9', views: '14.2K' },
    { title: 'Senderismo suave montaña', username: 'Emma Thompson', userId: 'u10', views: '12.0K' },
  ],
  senior: [
    { title: 'Winston cumple 9 años 🎂', username: 'Emma Thompson', userId: 'u10', views: '34.5K' },
    { title: 'Cuidados salchi senior', username: 'Emma Thompson', userId: 'u10', views: '30.1K' },
    { title: 'Sofá mode: activado siempre', username: 'Emma Thompson', userId: 'u10', views: '26.4K' },
    { title: 'Suplementos para articulaciones', username: 'Emma Thompson', userId: 'u10', views: '22.8K' },
    { title: 'Wurst a los 6: sabiduría', username: 'Lucas Müller', userId: 'u5', views: '19.6K' },
    { title: 'Paseos más cortos, más amor', username: 'Emma Thompson', userId: 'u10', views: '17.3K' },
    { title: 'Nap stack: 3 almohadas', username: 'James Wilson', userId: 'u2', views: '15.0K' },
    { title: 'Golden years del teckel', username: 'Emma Thompson', userId: 'u10', views: '12.8K' },
  ],
  tricks: [
    { title: 'Agility salchi nivel pro 🏆', username: 'Carlos Mendes', userId: 'u7', views: '46.2K' },
    { title: 'Rueda mortal... casi', username: 'Carlos Mendes', userId: 'u7', views: '39.8K' },
    { title: 'Salto de obstáculo mini', username: 'Yuki Tanaka', userId: 'u3', views: '33.5K' },
    { title: 'Apollo el showman', username: 'Carlos Mendes', userId: 'u7', views: '28.9K' },
    { title: 'Truco del barril', username: 'Priya Sharma', userId: 'u8', views: '24.6K' },
    { title: 'Bailar con salchi', username: 'Diego Fernández', userId: 'u11', views: '21.3K' },
    { title: 'Esconde el hueso challenge', username: 'Amara Okafor', userId: 'u4', views: '18.7K' },
    { title: 'Carrera de salchis 🏁', username: 'Isabella Rossi', userId: 'u6', views: '16.4K' },
  ],
}

export const CHIP_SHORT_LABELS: Record<DiscoverChipId, { title: string; icon: string }> = {
  all: { title: 'Salchi Shorts', icon: '🌭' },
  playdates: { title: 'Shorts Playdates', icon: '🌳' },
  health: { title: 'Shorts Salud', icon: '💊' },
  training: { title: 'Shorts Adiestramiento', icon: '🎓' },
  barf: { title: 'Shorts BARF', icon: '🥩' },
  memes: { title: 'Shorts Memes', icon: '😂' },
  travel: { title: 'Shorts Viajes', icon: '✈️' },
  costumes: { title: 'Shorts Disfraces', icon: '🎭' },
  stairs: { title: 'Salchi vs Escaleras', icon: '🪜' },
  puppies: { title: 'Shorts Cachorros', icon: '🍼' },
  breeding: { title: 'Shorts Cruzas', icon: '💕' },
  parks: { title: 'Shorts Paseos', icon: '🚶' },
  senior: { title: 'Shorts Senior', icon: '👴' },
  tricks: { title: 'Shorts Trucos', icon: '🎪' },
}

function chipIndex(chip: DiscoverChipId): number {
  const idx = DISCOVER_CHIPS.findIndex(c => c.id === chip)
  return idx >= 0 ? idx : 0
}

/** Elimina shorts con la misma videoUrl (conserva el primero). */
export function dedupeShortsByVideoUrl(shorts: VibeShort[]): VibeShort[] {
  const seen = new Set<string>()
  return shorts.filter(s => {
    if (!s.videoUrl || seen.has(s.videoUrl)) return false
    seen.add(s.videoUrl)
    return true
  })
}

/** Reasigna clips no usados a shorts duplicados (p. ej. shorts de un mismo usuario). */
export function ensureUniqueShortVideos(shorts: VibeShort[]): VibeShort[] {
  const seen = new Set<string>()
  let cursor = 0
  return shorts.map(short => {
    if (short.videoUrl && !seen.has(short.videoUrl)) {
      seen.add(short.videoUrl)
      return short
    }
    for (let i = 0; i < DACHSHUND_CLIPS.length; i++) {
      const clip = getClip(cursor + i)
      if (!seen.has(clip.url)) {
        seen.add(clip.url)
        cursor += i + 1
        return { ...short, videoUrl: clip.url, dogLabel: clip.label }
      }
    }
    return short
  })
}

export function getShortsForChip(chip: DiscoverChipId): VibeShort[] {
  const themes = CHIP_THEMES[chip] ?? CHIP_THEMES.all
  const clips = getClipsForChip(chipIndex(chip))
  return themes.slice(0, 8).map((t, i) => {
    const clip = clips[i]
    return {
      id: `${chip}-s${i + 1}`,
      chip,
      title: t.title,
      username: t.username,
      userId: t.userId,
      views: t.views,
      gradient: GRADIENTS[i],
      videoUrl: clip?.url ?? '',
      dogLabel: clip?.label,
    }
  })
}

export function getAllShorts(): VibeShort[] {
  return DISCOVER_CHIPS.flatMap(c => getShortsForChip(c.id))
}

function isUserPublished(short: VibeShort): boolean {
  return short.userId === 'me' || /^s\d{10,}$/.test(short.id)
}

export function isUserPublishedShort(short: VibeShort): boolean {
  return isUserPublished(short)
}

/** Shorts de stock siempre desde catálogo fresco (ignora cache viejo del store). */
export function getStockShortsForChip(chip: DiscoverChipId): VibeShort[] {
  return getShortsForChip(chip).filter(s => s.videoUrl)
}

export function mergeShorts(userShorts: VibeShort[] = []): VibeShort[] {
  const defaults = getAllShorts()
  const defaultById = new Map(defaults.map(s => [s.id, s]))
  const defaultIds = new Set(defaultById.keys())
  const usedUrls = new Set(defaults.map(s => s.videoUrl).filter(Boolean))
  let clipCursor = 0

  const published = userShorts
    .filter(s => isUserPublished(s) && !defaultIds.has(s.id))
    .map(s => {
      if (isAllowedShortVideoUrl(s.videoUrl) && !usedUrls.has(s.videoUrl)) {
        usedUrls.add(s.videoUrl)
        return s
      }
      for (let i = 0; i < DACHSHUND_CLIPS.length; i++) {
        const clip = getClip(clipCursor + i)
        if (!usedUrls.has(clip.url)) {
          usedUrls.add(clip.url)
          clipCursor += i + 1
          return { ...s, videoUrl: clip.url, dogLabel: clip.label }
        }
      }
      const fallback = getClip(0)
      return { ...s, videoUrl: fallback.url, dogLabel: fallback.label }
    })
  return [...published, ...defaults]
}

export function getShortsForUser(shorts: VibeShort[], userId: string) {
  return shorts.filter(s => s.userId === userId)
}

export const USERS_WITH_SHORTS = new Set(getAllShorts().map(s => s.userId))

export const DEFAULT_VIBE_SHORTS = getShortsForChip('all')