import type { User } from '../types'

export const DISCOVER_CHIPS = [
  { id: 'all', label: '🐾 Todos los salchis' },
  { id: 'playdates', label: '🌳 Playdates' },
  { id: 'health', label: '💊 Salud & Hernia' },
  { id: 'training', label: '🎓 Adiestramiento' },
  { id: 'barf', label: '🥩 Dieta BARF' },
  { id: 'memes', label: '😂 Memes salchicheros' },
  { id: 'travel', label: '✈️ Viajes con salchi' },
  { id: 'costumes', label: '🎭 Disfraces' },
  { id: 'stairs', label: '🪜 Salchi vs Escaleras' },
  { id: 'puppies', label: '🍼 Cachorros' },
  { id: 'breeding', label: '💕 Cruzas' },
  { id: 'parks', label: '🚶 Paseos urbanos' },
  { id: 'senior', label: '👴 Salchis senior' },
  { id: 'tricks', label: '🎪 Trucos & Show' },
] as const

export const DISCOVER_SUBTABS = [
  { id: 'recommended', label: 'Recomendados para vos' },
  { id: 'shorts_trending', label: '🎥 Salchi Shorts Trending' },
  { id: 'rating', label: 'Mejor rating salchichero' },
  { id: 'high_match', label: 'Alta compatibilidad 90%+' },
  { id: 'new', label: 'Nuevos esta semana' },
  { id: 'playdates_ba', label: 'Playdates Buenos Aires' },
] as const

export const SORT_OPTIONS = [
  { id: 'rating', label: 'Mejor valorados' },
  { id: 'active', label: 'Más activos ahora' },
  { id: 'interests', label: 'Más compatibles' },
] as const

export type DiscoverChipId = typeof DISCOVER_CHIPS[number]['id']
export type DiscoverSubTabId = typeof DISCOVER_SUBTABS[number]['id']
export type SortOptionId = typeof SORT_OPTIONS[number]['id']

const hasInterest = (u: User, ...patterns: RegExp[]) =>
  u.interests.some(i => patterns.some(p => p.test(i)))

export const CHIP_FILTERS: Record<string, (u: User) => boolean> = {
  all: () => true,
  playdates: u => hasInterest(u, /playdate|parque|paseo/i),
  health: u =>
    hasInterest(u, /salud|hernia|obesidad|veterinario|prevención/i) ||
    (u.dog.healthNotes?.some(n => /hernia|obesidad|salud/i.test(n)) ?? false),
  training: u => hasInterest(u, /adiestramiento|truco|obediencia|educación/i),
  barf: u => hasInterest(u, /barf|dieta|alimentación|comida natural/i),
  memes: u => hasInterest(u, /meme|humor|gracioso|viral/i),
  travel: u => hasInterest(u, /viaje|road trip|avión|mochila/i),
  costumes: u => hasInterest(u, /disfraz|cosplay|halloween|outfit/i),
  stairs: u => hasInterest(u, /escalera|subir|bajar|espalda/i) || (u.dog.healthNotes?.some(n => /escalera|hernia/i.test(n)) ?? false),
  puppies: u => u.dog.age <= 2 || hasInterest(u, /cachorro|cría|socialización/i),
  breeding: u => hasInterest(u, /cruza|reproducción|hembra|macho/i) || u.dog.sex === 'hembra',
  parks: u => hasInterest(u, /paseo|parque|senderismo|caminata/i),
  senior: u => u.dog.age >= 8 || hasInterest(u, /senior|anciano|geriatr/i),
  tricks: u => hasInterest(u, /truco|show|agility|talento/i),
}