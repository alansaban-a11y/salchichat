import type { User } from '../types'
import { worldCountries } from '../data/countries'

export function matchesUserSearch(user: User, query: string): boolean {
  const q = query.trim().toLowerCase()
  if (!q) return true
  return (
    user.name.toLowerCase().includes(q) ||
    user.dog.name.toLowerCase().includes(q) ||
    user.dog.color.toLowerCase().includes(q) ||
    user.dog.size.toLowerCase().includes(q) ||
    user.country.toLowerCase().includes(q) ||
    user.city.toLowerCase().includes(q) ||
    user.region.toLowerCase().includes(q) ||
    user.interests.some(i => i.toLowerCase().includes(q)) ||
    user.languages.some(l => l.toLowerCase().includes(q)) ||
    (user.dog.healthNotes?.some(n => n.toLowerCase().includes(q)) ?? false)
  )
}

export interface WorldSearchCriteria {
  countries: string[]
  interests: string[]
  chipHint?: string
}

export function parseWorldSearch(query: string): WorldSearchCriteria {
  const q = query.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
  const countries: string[] = []
  const interests: string[] = []

  for (const c of worldCountries) {
    const normalizedName = c.name.toLowerCase().normalize('NFD').replace(/\p{Diacritic}/gu, '')
    if (q.includes(normalizedName) || q.includes(c.code)) {
      countries.push(c.name)
    }
  }

  if ((q.includes('buenos aires') || q.includes('argentina')) && !countries.includes('Argentina')) {
    countries.push('Argentina')
  }
  if ((q.includes('barcelona') || q.includes('espana')) && !countries.includes('España')) {
    countries.push('España')
  }

  const interestMap: [RegExp, string][] = [
    [/playdate|juntada|parque/i, 'playdates'],
    [/hernia|salud|veterin|obesidad|espalda/i, 'health'],
    [/adiestra|entrena|educa|obediencia/i, 'training'],
    [/barf|dieta|racion|alimentacion natural/i, 'barf'],
    [/meme|humor|gracioso|viral/i, 'memes'],
    [/viaj|road trip|avion|mochila/i, 'travel'],
    [/disfraz|halloween|cosplay/i, 'costumes'],
    [/escalera|rampa|subir|bajar/i, 'stairs'],
    [/cachorro|bebe|puppy|socializacion/i, 'puppies'],
    [/cruza|hembra|macho|reproduccion|pareja/i, 'breeding'],
    [/paseo|caminata|senderismo/i, 'parks'],
    [/senior|anciano|viejo|geriatr/i, 'senior'],
    [/truco|show|agility|talento/i, 'tricks'],
  ]

  let chipHint: string | undefined
  for (const [re, chip] of interestMap) {
    if (re.test(q)) {
      interests.push(chip)
      chipHint ??= chip
    }
  }

  return { countries, interests, chipHint }
}

function matchesInterestKeyword(user: User, keyword: string): boolean {
  switch (keyword) {
    case 'playdates':
      return user.interests.some(i => /playdate|parque/i.test(i))
    case 'health':
      return user.interests.some(i => /salud|hernia|obesidad|prevención/i.test(i)) ||
        (user.dog.healthNotes?.some(n => /hernia|obesidad|salud/i.test(n)) ?? false)
    case 'training':
      return user.interests.some(i => /adiestramiento|obediencia|educación/i.test(i))
    case 'barf':
      return user.interests.some(i => /barf|dieta|alimentación/i.test(i))
    case 'memes':
      return user.interests.some(i => /meme|humor/i.test(i))
    case 'travel':
      return user.interests.some(i => /viaje/i.test(i))
    case 'costumes':
      return user.interests.some(i => /disfraz/i.test(i))
    case 'stairs':
      return user.interests.some(i => /escalera/i.test(i)) ||
        (user.dog.healthNotes?.some(n => /escalera|hernia/i.test(n)) ?? false)
    case 'puppies':
      return user.dog.age <= 2 || user.interests.some(i => /cachorro/i.test(i))
    case 'breeding':
      return user.interests.some(i => /cruza/i.test(i))
    case 'parks':
      return user.interests.some(i => /paseo|parque/i.test(i))
    case 'senior':
      return user.dog.age >= 8 || user.interests.some(i => /senior/i.test(i))
    case 'tricks':
      return user.interests.some(i => /truco|show|agility/i.test(i))
    default:
      return false
  }
}

export function filterByWorldSearch(users: User[], criteria: WorldSearchCriteria): User[] {
  let result = users

  if (criteria.countries.length > 0) {
    result = result.filter(u => criteria.countries.includes(u.country))
  }

  if (criteria.interests.length === 0) return result

  const narrowed = result.filter(u =>
    criteria.interests.some(kw => matchesInterestKeyword(u, kw))
  )

  return narrowed.length > 0 ? narrowed : result
}