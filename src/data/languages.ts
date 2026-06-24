export interface Language {
  id: string
  name: string
  flag: string
  region: string
}

export const worldLanguages: Language[] = [
  { id: 'es', name: 'Español', flag: '🇪🇸', region: 'Europa' },
  { id: 'en', name: 'Inglés', flag: '🇬🇧', region: 'Global' },
  { id: 'pt', name: 'Portugués', flag: '🇧🇷', region: 'América' },
  { id: 'fr', name: 'Francés', flag: '🇫🇷', region: 'Europa' },
  { id: 'de', name: 'Alemán', flag: '🇩🇪', region: 'Europa' },
  { id: 'it', name: 'Italiano', flag: '🇮🇹', region: 'Europa' },
  { id: 'ca', name: 'Catalán', flag: '🏴', region: 'Europa' },
  { id: 'ja', name: 'Japonés', flag: '🇯🇵', region: 'Asia' },
  { id: 'zh', name: 'Mandarín', flag: '🇨🇳', region: 'Asia' },
  { id: 'hi', name: 'Hindi', flag: '🇮🇳', region: 'Asia' },
  { id: 'ta', name: 'Tamil', flag: '🇮🇳', region: 'Asia' },
  { id: 'gu', name: 'Gujarati', flag: '🇮🇳', region: 'Asia' },
  { id: 'ar', name: 'Árabe', flag: '🇦🇪', region: 'Asia' },
  { id: 'yo', name: 'Yoruba', flag: '🇳🇬', region: 'África' },
  { id: 'nl', name: 'Neerlandés', flag: '🇳🇱', region: 'Europa' },
  { id: 'ru', name: 'Ruso', flag: '🇷🇺', region: 'Europa' },
  { id: 'ko', name: 'Coreano', flag: '🇰🇷', region: 'Asia' },
]

export function getLanguageByName(name: string): Language | undefined {
  return worldLanguages.find(l => l.name === name)
}