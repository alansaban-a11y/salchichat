export interface Country {
  code: string
  name: string
  flag: string
  region: string
  cities: string[]
}

export const worldCountries: Country[] = [
  { code: 'mx', name: 'México', flag: '🇲🇽', region: 'América', cities: ['Ciudad de México', 'Guadalajara', 'Monterrey', 'Cancún'] },
  { code: 'ar', name: 'Argentina', flag: '🇦🇷', region: 'América', cities: ['Buenos Aires', 'Córdoba', 'Rosario', 'Mendoza'] },
  { code: 'br', name: 'Brasil', flag: '🇧🇷', region: 'América', cities: ['São Paulo', 'Río de Janeiro', 'Brasilia', 'Salvador'] },
  { code: 'co', name: 'Colombia', flag: '🇨🇴', region: 'América', cities: ['Bogotá', 'Medellín', 'Cali', 'Cartagena'] },
  { code: 'cl', name: 'Chile', flag: '🇨🇱', region: 'América', cities: ['Santiago', 'Valparaíso', 'Concepción'] },
  { code: 'pe', name: 'Perú', flag: '🇵🇪', region: 'América', cities: ['Lima', 'Cusco', 'Arequipa'] },
  { code: 'us', name: 'Estados Unidos', flag: '🇺🇸', region: 'América', cities: ['Nueva York', 'Los Ángeles', 'San Francisco', 'Miami'] },
  { code: 'ca', name: 'Canadá', flag: '🇨🇦', region: 'América', cities: ['Toronto', 'Vancouver', 'Montreal'] },
  { code: 'es', name: 'España', flag: '🇪🇸', region: 'Europa', cities: ['Madrid', 'Barcelona', 'Sevilla', 'Valencia'] },
  { code: 'fr', name: 'Francia', flag: '🇫🇷', region: 'Europa', cities: ['París', 'Lyon', 'Marsella', 'Niza'] },
  { code: 'de', name: 'Alemania', flag: '🇩🇪', region: 'Europa', cities: ['Berlín', 'Múnich', 'Hamburgo', 'Frankfurt'] },
  { code: 'it', name: 'Italia', flag: '🇮🇹', region: 'Europa', cities: ['Roma', 'Milán', 'Florencia', 'Venecia'] },
  { code: 'gb', name: 'Reino Unido', flag: '🇬🇧', region: 'Europa', cities: ['Londres', 'Manchester', 'Edimburgo', 'Liverpool'] },
  { code: 'pt', name: 'Portugal', flag: '🇵🇹', region: 'Europa', cities: ['Lisboa', 'Oporto', 'Faro'] },
  { code: 'nl', name: 'Países Bajos', flag: '🇳🇱', region: 'Europa', cities: ['Ámsterdam', 'Rotterdam', 'La Haya'] },
  { code: 'se', name: 'Suecia', flag: '🇸🇪', region: 'Europa', cities: ['Estocolmo', 'Gotemburgo', 'Malmö'] },
  { code: 'ch', name: 'Suiza', flag: '🇨🇭', region: 'Europa', cities: ['Zúrich', 'Ginebra', 'Berna'] },
  { code: 'ru', name: 'Rusia', flag: '🇷🇺', region: 'Europa', cities: ['Moscú', 'San Petersburgo', 'Kazán'] },
  { code: 'jp', name: 'Japón', flag: '🇯🇵', region: 'Asia', cities: ['Tokio', 'Osaka', 'Kioto', 'Yokohama'] },
  { code: 'cn', name: 'China', flag: '🇨🇳', region: 'Asia', cities: ['Pekín', 'Shanghái', 'Shenzhen', 'Hong Kong'] },
  { code: 'in', name: 'India', flag: '🇮🇳', region: 'Asia', cities: ['Mumbai', 'Delhi', 'Bangalore', 'Chennai'] },
  { code: 'kr', name: 'Corea del Sur', flag: '🇰🇷', region: 'Asia', cities: ['Seúl', 'Busan', 'Incheon'] },
  { code: 'th', name: 'Tailandia', flag: '🇹🇭', region: 'Asia', cities: ['Bangkok', 'Chiang Mai', 'Phuket'] },
  { code: 'id', name: 'Indonesia', flag: '🇮🇩', region: 'Asia', cities: ['Yakarta', 'Bali', 'Surabaya'] },
  { code: 'ph', name: 'Filipinas', flag: '🇵🇭', region: 'Asia', cities: ['Manila', 'Cebú', 'Davao'] },
  { code: 'ae', name: 'Emiratos Árabes', flag: '🇦🇪', region: 'Asia', cities: ['Dubái', 'Abu Dhabi', 'Sharjah'] },
  { code: 'sa', name: 'Arabia Saudita', flag: '🇸🇦', region: 'Asia', cities: ['Riad', 'Yeda', 'La Meca'] },
  { code: 'il', name: 'Israel', flag: '🇮🇱', region: 'Asia', cities: ['Tel Aviv', 'Jerusalén', 'Haifa'] },
  { code: 'tr', name: 'Turquía', flag: '🇹🇷', region: 'Asia', cities: ['Estambul', 'Ankara', 'Antalya'] },
  { code: 'ng', name: 'Nigeria', flag: '🇳🇬', region: 'África', cities: ['Lagos', 'Abuja', 'Kano'] },
  { code: 'eg', name: 'Egipto', flag: '🇪🇬', region: 'África', cities: ['El Cairo', 'Alejandría', 'Giza'] },
  { code: 'za', name: 'Sudáfrica', flag: '🇿🇦', region: 'África', cities: ['Johannesburgo', 'Ciudad del Cabo', 'Durban'] },
  { code: 'ke', name: 'Kenia', flag: '🇰🇪', region: 'África', cities: ['Nairobi', 'Mombasa', 'Kisumu'] },
  { code: 'ma', name: 'Marruecos', flag: '🇲🇦', region: 'África', cities: ['Casablanca', 'Marrakech', 'Rabat'] },
  { code: 'au', name: 'Australia', flag: '🇦🇺', region: 'Oceanía', cities: ['Sídney', 'Melbourne', 'Brisbane'] },
  { code: 'nz', name: 'Nueva Zelanda', flag: '🇳🇿', region: 'Oceanía', cities: ['Auckland', 'Wellington', 'Christchurch'] },
]

export function getCountryByName(name: string): Country | undefined {
  return worldCountries.find(c => c.name === name)
}

export function getCountryByCode(code: string): Country | undefined {
  return worldCountries.find(c => c.code === code)
}