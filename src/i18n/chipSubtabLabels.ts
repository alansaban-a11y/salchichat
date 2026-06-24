import type { ChipId, SubTabId } from './types'

export const CHIP_LABELS: Record<ChipId, Record<'es' | 'en' | 'pt' | 'fr' | 'de' | 'ja', string>> = {
  all:       { es: '🐾 Todos los salchis', en: '🐾 All dachshunds', pt: '🐾 Todos os salsichas', fr: '🐾 Tous les teckels', de: '🐾 Alle Dackel', ja: '🐾 すべてのダックス' },
  playdates: { es: '🌳 Playdates', en: '🌳 Playdates', pt: '🌳 Playdates', fr: '🌳 Playdates', de: '🌳 Playdates', ja: '🌳 遊び会' },
  health:    { es: '💊 Salud & Hernia', en: '💊 Health & IVDD', pt: '💊 Saúde & Hérnia', fr: '💊 Santé & Hernie', de: '💊 Gesundheit', ja: '💊 健康' },
  training:  { es: '🎓 Adiestramiento', en: '🎓 Training', pt: '🎓 Adestramento', fr: '🎓 Éducation', de: '🎓 Training', ja: '🎓 しつけ' },
  barf:      { es: '🥩 Dieta BARF', en: '🥩 BARF Diet', pt: '🥩 Dieta BARF', fr: '🥩 Alimentation BARF', de: '🥩 BARF Diät', ja: '🥩 BARF食' },
  memes:     { es: '😂 Memes salchicheros', en: '😂 Dachshund memes', pt: '😂 Memes salsicheiros', fr: '😂 Memes teckel', de: '😂 Dackel-Memes', ja: '😂 ダックスミーム' },
  travel:    { es: '✈️ Viajes con salchi', en: '✈️ Travel with dachs', pt: '✈️ Viagens com salsicha', fr: '✈️ Voyages teckel', de: '✈️ Reisen mit Dackel', ja: '✈️ 旅行' },
  costumes:  { es: '🎭 Disfraces', en: '🎭 Costumes', pt: '🎭 Fantasias', fr: '🎭 Déguisements', de: '🎭 Kostüme', ja: '🎭 コスチューム' },
  stairs:    { es: '🪜 Salchi vs Escaleras', en: '🪜 Dachs vs Stairs', pt: '🪜 Salsicha vs Escadas', fr: '🪜 Teckel vs Escaliers', de: '🪜 Dackel vs Treppen', ja: '🪜 階段問題' },
  puppies:   { es: '🍼 Cachorros', en: '🍼 Puppies', pt: '🍼 Filhotes', fr: '🍼 Chiots', de: '🍼 Welpen', ja: '🍼 子犬' },
  breeding:  { es: '💕 Cruzas', en: '💕 Breeding', pt: '💕 Cruza', fr: '💕 Reproduction', de: '💕 Zucht', ja: '💕 繁殖' },
  parks:     { es: '🚶 Paseos urbanos', en: '🚶 Urban walks', pt: '🚶 Passeios urbanos', fr: '🚶 Promenades', de: '🚶 Stadtbummel', ja: '🚶 散歩' },
  senior:    { es: '👴 Salchis senior', en: '👴 Senior dachs', pt: '👴 Salsichas idosos', fr: '👴 Teckels seniors', de: '👴 Senioren-Dackel', ja: '👴 シニア' },
  tricks:    { es: '🎪 Trucos & Show', en: '🎪 Tricks & Show', pt: '🎪 Truques & Show', fr: '🎪 Tours & Show', de: '🎪 Tricks & Show', ja: '🎪 トリック' },
}

export const SUBTAB_LABELS: Record<SubTabId, Record<'es' | 'en' | 'pt' | 'fr' | 'de' | 'ja', string>> = {
  recommended:    { es: 'Recomendados para vos', en: 'Recommended for you', pt: 'Recomendados para você', fr: 'Recommandés pour vous', de: 'Empfohlen für dich', ja: 'おすすめ' },
  shorts_trending:{ es: '🎥 Salchi Shorts Trending', en: '🎥 Trending Shorts', pt: '🎥 Shorts em alta', fr: '🎥 Shorts tendance', de: '🎥 Trending Shorts', ja: '🎥 トレンドショート' },
  rating:         { es: 'Mejor rating salchichero', en: 'Top dachshund rating', pt: 'Melhor avaliação', fr: 'Meilleure note teckel', de: 'Beste Bewertung', ja: '高評価' },
  high_match:     { es: 'Alta compatibilidad 90%+', en: '90%+ compatibility', pt: 'Alta compatibilidade 90%+', fr: 'Compatibilité 90%+', de: '90%+ Kompatibilität', ja: '相性90%以上' },
  new:            { es: 'Nuevos esta semana', en: 'New this week', pt: 'Novos esta semana', fr: 'Nouveaux cette semaine', de: 'Neu diese Woche', ja: '今週の新着' },
  playdates_ba:   { es: 'Playdates Buenos Aires', en: 'Playdates Buenos Aires', pt: 'Playdates Buenos Aires', fr: 'Playdates Buenos Aires', de: 'Playdates Buenos Aires', ja: 'ブエノスアイレス' },
}

export function chipsFor(locale: 'es' | 'en' | 'pt' | 'fr' | 'de' | 'ja') {
  return Object.fromEntries(
    (Object.keys(CHIP_LABELS) as ChipId[]).map(id => [id, CHIP_LABELS[id][locale]])
  ) as Record<ChipId, string>
}

export function subtabsFor(locale: 'es' | 'en' | 'pt' | 'fr' | 'de' | 'ja') {
  return Object.fromEntries(
    (Object.keys(SUBTAB_LABELS) as SubTabId[]).map(id => [id, SUBTAB_LABELS[id][locale]])
  ) as Record<SubTabId, string>
}