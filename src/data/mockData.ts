import type { User, Chat, Message, Category } from '../types'
import { worldCountries } from './countries'

export const CURRENT_USER_ID = 'me'

export const currentUser: User = {
  id: CURRENT_USER_ID,
  name: 'Tú',
  avatar: '🧑',
  bio: 'Papá orgulloso de salchicha. Buscando playdates y tips de salud para mi mini chocolate.',
  country: 'México',
  countryCode: 'mx',
  countryFlag: '🇲🇽',
  region: 'América',
  city: 'Ciudad de México',
  languages: ['Español', 'Inglés'],
  interests: ['Paseos en parque', 'Playdates', 'Memes salchicheros', 'Prevención hernia'],
  online: true,
  memberSince: '2025-03-15',
  dog: {
    name: 'Bruno',
    avatar: '🌭',
    size: 'mini',
    color: 'chocolate',
    age: 4,
    weight: 5.8,
    sex: 'macho',
    vaccinated: true,
    healthNotes: ['Sin hernia', 'Peso ideal'],
    gallery: ['🐶', '🦴', '🛏️', '🌳', '🥰'],
  },
}

const users: Omit<User, 'id'>[] = [
  {
    name: 'Sofía García', avatar: '👩',
    bio: 'Mamá de Greta, salchi roja estándar. Organizo playdates los domingos en el parque de la Ciutadella.',
    country: 'España', countryCode: 'es', countryFlag: '🇪🇸', region: 'Europa', city: 'Barcelona',
    languages: ['Español', 'Catalán', 'Inglés'],
    interests: ['Playdates', 'Paseos en parque', 'Disfraces', 'Fotos de perros'],
    online: true, memberSince: '2024-08-20',
    dog: { name: 'Greta', avatar: '🐕', size: 'standard', color: 'rojo', age: 3, weight: 8.1, sex: 'hembra', vaccinated: true, healthNotes: ['Sin hernia'], gallery: ['🌭', '🎀', '🌳', '📸'] },
  },
  {
    name: 'James Wilson', avatar: '👨',
    bio: 'Tech dad + Frank the dapple. Tips de ergonomía para salchis en home office.',
    country: 'Estados Unidos', countryCode: 'us', countryFlag: '🇺🇸', region: 'América', city: 'San Francisco',
    languages: ['Inglés', 'Español'],
    interests: ['Prevención hernia', 'Adiestramiento', 'Memes salchicheros', 'Salud de salchichas'],
    online: false, lastSeen: 'hace 2h', memberSince: '2024-01-10',
    dog: { name: 'Frank', avatar: '🦴', size: 'standard', color: 'dapple', age: 5, weight: 9.2, sex: 'macho', vaccinated: true, healthNotes: ['Hernia leve controlada', 'Rampas en casa'], gallery: ['💻', '🪜', '🛋️'] },
  },
  {
    name: 'Yuki Tanaka', avatar: '👩‍💼',
    bio: 'Kaninchen lover en Tokio. Greta-mini duerme en posiciones imposibles (contenido viral garantizado).',
    country: 'Japón', countryCode: 'jp', countryFlag: '🇯🇵', region: 'Asia', city: 'Tokio',
    languages: ['Japonés', 'Inglés'],
    interests: ['Memes salchicheros', 'Fotos de perros', 'Trucos & Show', 'Viajes con salchicha'],
    online: true, memberSince: '2024-11-05',
    dog: { name: 'Mochi', avatar: '🥟', size: 'kaninchen', color: 'crema', age: 2, weight: 3.9, sex: 'hembra', vaccinated: true, gallery: ['😴', '📱', '🎌', '🐾'] },
  },
  {
    name: 'Amara Okafor', avatar: '👩‍🎤',
    bio: 'Croco la salchi negra es la estrella de mi barrio. Playdates masivos los sábados.',
    country: 'Nigeria', countryCode: 'ng', countryFlag: '🇳🇬', region: 'África', city: 'Lagos',
    languages: ['Inglés', 'Yoruba', 'Francés'],
    interests: ['Playdates', 'Paseos en parque', 'Memes salchicheros', 'Grupos WhatsApp salchi'],
    online: true, memberSince: '2025-01-22',
    dog: { name: 'Croco', avatar: '🖤', size: 'standard', color: 'negro', age: 4, weight: 7.8, sex: 'macho', vaccinated: true, gallery: ['🎤', '🌶️', '🐶'] },
  },
  {
    name: 'Lucas Müller', avatar: '🧔',
    bio: 'Chef BARF para salchichas en Berlín. Recetas caseras y control de peso.',
    country: 'Alemania', countryCode: 'de', countryFlag: '🇩🇪', region: 'Europa', city: 'Berlín',
    languages: ['Alemán', 'Inglés', 'Francés'],
    interests: ['Dieta BARF', 'Salud de salchichas', 'Obesidad en salchis', 'Paseos en parque'],
    online: false, lastSeen: 'ayer', memberSince: '2024-06-18',
    dog: { name: 'Wurst', avatar: '🥩', size: 'standard', color: 'chocolate', age: 6, weight: 10.5, sex: 'macho', vaccinated: true, healthNotes: ['Control de peso activo'], gallery: ['🍖', '⚖️', '🌭'] },
  },
  {
    name: 'Isabella Rossi', avatar: '👩‍🎨',
    bio: 'Diseño disfraces para salchichas. Pasta la dapple es mi musa en Roma.',
    country: 'Italia', countryCode: 'it', countryFlag: '🇮🇹', region: 'Europa', city: 'Roma',
    languages: ['Italiano', 'Inglés', 'Español'],
    interests: ['Disfraces', 'Fotos de perros', 'Memes salchicheros', 'Carreras de salchis'],
    online: true, memberSince: '2024-09-30',
    dog: { name: 'Pasta', avatar: '🍝', size: 'mini', color: 'dapple', age: 3, weight: 5.2, sex: 'hembra', vaccinated: true, gallery: ['👗', '🎃', '📷', '🇮🇹'] },
  },
  {
    name: 'Carlos Mendes', avatar: '👨‍🚀',
    bio: 'Ingeniero y papá de Apollo. Entreno salchis para agility (sí, se puede).',
    country: 'Brasil', countryCode: 'br', countryFlag: '🇧🇷', region: 'América', city: 'São Paulo',
    languages: ['Portugués', 'Inglés', 'Español'],
    interests: ['Trucos & Show', 'Adiestramiento', 'Carreras de salchis', 'Paseos en parque'],
    online: false, lastSeen: 'hace 30min', memberSince: '2025-02-14',
    dog: { name: 'Apollo', avatar: '🚀', size: 'standard', color: 'rojo', age: 4, weight: 8.7, sex: 'macho', vaccinated: true, gallery: ['🏆', '🎪', '⚡'] },
  },
  {
    name: 'Priya Sharma', avatar: '👩‍💻',
    bio: 'Dev + mamá de Chai. Calculadora de ración casera y tips de espalda para salchis.',
    country: 'India', countryCode: 'in', countryFlag: '🇮🇳', region: 'Asia', city: 'Bangalore',
    languages: ['Hindi', 'Inglés', 'Tamil'],
    interests: ['Dieta BARF', 'Prevención hernia', 'Salud de salchichas', 'Adiestramiento'],
    online: true, memberSince: '2024-04-07',
    dog: { name: 'Chai', avatar: '☕', size: 'mini', color: 'atigrado', age: 5, weight: 5.5, sex: 'hembra', vaccinated: true, healthNotes: ['Sin hernia', 'Yoga con mamá'], gallery: ['🧘', '🦴', '💊'] },
  },
  {
    name: 'Ahmed Hassan', avatar: '👨‍🏫',
    bio: 'Fotógrafo de salchichas en El Cairo. Tut el arlequín posa mejor que yo.',
    country: 'Egipto', countryCode: 'eg', countryFlag: '🇪🇬', region: 'África', city: 'El Cairo',
    languages: ['Árabe', 'Inglés', 'Francés'],
    interests: ['Fotos de perros', 'Memes salchicheros', 'Viajes con salchicha', 'Disfraces'],
    online: false, lastSeen: 'hace 1h', memberSince: '2024-12-01',
    dog: { name: 'Tut', avatar: '🏺', size: 'standard', color: 'arlequin', age: 4, weight: 7.5, sex: 'macho', vaccinated: true, gallery: ['📸', '🌅', '🐾'] },
  },
  {
    name: 'Emma Thompson', avatar: '👩‍⚕️',
    bio: 'Veterinaria en Londres. Especialista en hernia de disco en teckels. Consultas gratis en la app.',
    country: 'Reino Unido', countryCode: 'gb', countryFlag: '🇬🇧', region: 'Europa', city: 'Londres',
    languages: ['Inglés', 'Francés'],
    interests: ['Salud de salchichas', 'Prevención hernia', 'Salchis senior', 'Adiestramiento'],
    online: true, memberSince: '2024-07-25',
    dog: { name: 'Winston', avatar: '👴', size: 'standard', color: 'negro', age: 9, weight: 8.9, sex: 'macho', vaccinated: true, healthNotes: ['Senior', 'Fisioterapia semanal'], gallery: ['💊', '🛏️', '❤️'] },
  },
  {
    name: 'Diego Fernández', avatar: '🧑‍🎓',
    bio: 'Arquitecto en BA. Milonga la salchi tumbera — playdates en Bosques de Palermo todos los jueves.',
    country: 'Argentina', countryCode: 'ar', countryFlag: '🇦🇷', region: 'América', city: 'Buenos Aires',
    languages: ['Español', 'Inglés', 'Italiano'],
    interests: ['Playdates', 'Paseos en parque', 'Memes salchicheros', 'Viajes con salchicha'],
    online: true, memberSince: '2025-04-01',
    dog: { name: 'Milonga', avatar: '💃', size: 'standard', color: 'rojo', age: 2, weight: 7.1, sex: 'hembra', vaccinated: true, gallery: ['🇦🇷', '🌳', '🥰', '🎵'] },
  },
  {
    name: 'Mei Lin', avatar: '👩‍🔬',
    bio: 'Investigadora + mamá de Dumpling kaninchen. Tips de socialización para cachorros.',
    country: 'China', countryCode: 'cn', countryFlag: '🇨🇳', region: 'Asia', city: 'Shanghái',
    languages: ['Mandarín', 'Inglés'],
    interests: ['Cachorros', 'Adiestramiento', 'Salud de salchichas', 'Paseos en parque'],
    online: false, lastSeen: 'hace 3h', memberSince: '2024-10-12',
    dog: { name: 'Dumpling', avatar: '🥟', size: 'kaninchen', color: 'crema', age: 1, weight: 3.2, sex: 'hembra', vaccinated: true, gallery: ['🍼', '🐾', '🎀'] },
  },
  {
    name: 'Fatima Al-Rashid', avatar: '👩‍💼',
    bio: 'Organizo cruces responsables en Dubái. Schnitzel busca novia mini chocolate.',
    country: 'Emiratos Árabes', countryCode: 'ae', countryFlag: '🇦🇪', region: 'Asia', city: 'Dubái',
    languages: ['Árabe', 'Inglés', 'Hindi'],
    interests: ['Cruzas responsables', 'Salud de salchichas', 'Viajes con salchicha', 'Disfraces'],
    online: true, memberSince: '2025-05-10',
    dog: { name: 'Schnitzel', avatar: '🌴', size: 'mini', color: 'chocolate', age: 3, weight: 5.0, sex: 'macho', vaccinated: true, gallery: ['💕', '🏜️', '🌭'] },
  },
  {
    name: 'Olivier Dubois', avatar: '🧑‍🍳',
    bio: 'Pastelero parisino con salchi escalera-fóbica. Rampas DIY y humor francés.',
    country: 'Francia', countryCode: 'fr', countryFlag: '🇫🇷', region: 'Europa', city: 'París',
    languages: ['Francés', 'Inglés'],
    interests: ['Salchi vs Escaleras', 'Memes salchicheros', 'Prevención hernia', 'Disfraces'],
    online: false, lastSeen: 'hace 5h', memberSince: '2024-03-28',
    dog: { name: 'Baguette', avatar: '🥖', size: 'standard', color: 'rojo', age: 5, weight: 8.4, sex: 'macho', vaccinated: true, healthNotes: ['Miedo a escaleras', 'Rampas instaladas'], gallery: ['🪜', '😱', '🥐'] },
  },
  {
    name: 'Zara Patel', avatar: '👩‍🎓',
    bio: 'Estudiante de veterinaria en Mumbai. Documento posiciones raras de salchis para la ciencia.',
    country: 'India', countryCode: 'in', countryFlag: '🇮🇳', region: 'Asia', city: 'Mumbai',
    languages: ['Hindi', 'Inglés', 'Gujarati'],
    interests: ['Memes salchicheros', 'Fotos de perros', 'Cachorros', 'Salud de salchichas'],
    online: true, memberSince: '2025-06-01',
    dog: { name: 'Masala', avatar: '🌶️', size: 'mini', color: 'atigrado', age: 2, weight: 4.8, sex: 'hembra', vaccinated: true, gallery: ['😴', '📚', '🐶'] },
  },
]

export const mockUsers: User[] = users.map((u, i) => ({ ...u, id: `u${i + 1}` }))

export const countries: Category[] = worldCountries.map(c => ({
  id: c.code,
  name: c.name,
  icon: c.flag,
  type: 'country' as const,
}))

export const places: Category[] = [
  { id: 'barcelona', name: 'Barcelona', icon: '🏛️', type: 'place' },
  { id: 'tokyo', name: 'Tokio', icon: '🗼', type: 'place' },
  { id: 'paris', name: 'París', icon: '🗼', type: 'place' },
  { id: 'ba', name: 'Buenos Aires', icon: '💃', type: 'place' },
  { id: 'london', name: 'Londres', icon: '🎡', type: 'place' },
  { id: 'dubai', name: 'Dubái', icon: '🏜️', type: 'place' },
  { id: 'berlin', name: 'Berlín', icon: '🎭', type: 'place' },
  { id: 'cdmx', name: 'Ciudad de México', icon: '🌮', type: 'place' },
  { id: 'rome', name: 'Roma', icon: '⛪', type: 'place' },
  { id: 'sf', name: 'San Francisco', icon: '🌉', type: 'place' },
]

export const interests: Category[] = [
  { id: 'playdates', name: 'Playdates', icon: '🌳', type: 'interest' },
  { id: 'parks', name: 'Paseos en parque', icon: '🚶', type: 'interest' },
  { id: 'training', name: 'Adiestramiento', icon: '🎓', type: 'interest' },
  { id: 'barf', name: 'Dieta BARF', icon: '🥩', type: 'interest' },
  { id: 'memes', name: 'Memes salchicheros', icon: '😂', type: 'interest' },
  { id: 'travel', name: 'Viajes con salchicha', icon: '✈️', type: 'interest' },
  { id: 'health', name: 'Salud de salchichas', icon: '💊', type: 'interest' },
  { id: 'hernia', name: 'Prevención hernia', icon: '🦴', type: 'interest' },
  { id: 'photos', name: 'Fotos de perros', icon: '📸', type: 'interest' },
  { id: 'breeding', name: 'Cruzas responsables', icon: '💕', type: 'interest' },
  { id: 'costumes', name: 'Disfraces', icon: '🎭', type: 'interest' },
  { id: 'stairs', name: 'Salchi vs Escaleras', icon: '🪜', type: 'interest' },
  { id: 'whatsapp', name: 'Grupos WhatsApp salchi', icon: '💬', type: 'interest' },
  { id: 'races', name: 'Carreras de salchis', icon: '🏁', type: 'interest' },
]

export const initialChats: Chat[] = [
  { id: 'c1', participantIds: [CURRENT_USER_ID, 'u1'], lastMessage: '¡El domingo hay playdate con 8 salchis! 🐾', lastMessageTime: '14:32', unread: 2 },
  { id: 'c2', participantIds: [CURRENT_USER_ID, 'u3'], lastMessage: 'Mochi durmió en posición banana otra vez 😂', lastMessageTime: '12:15', unread: 0 },
  { id: 'c3', participantIds: [CURRENT_USER_ID, 'u8'], lastMessage: 'Te paso la calculadora de ración actualizada', lastMessageTime: 'ayer', unread: 0 },
]

export const initialMessages: Message[] = [
  { id: 'm1', chatId: 'c1', senderId: 'u1', text: '¡Hola! Vi que también tenés salchi chocolate 🌭', timestamp: '14:20', read: true },
  { id: 'm2', chatId: 'c1', senderId: CURRENT_USER_ID, text: '¡Hola Sofía! Sí, Bruno es mini chocolate de 4 años', timestamp: '14:25', read: true },
  { id: 'm3', chatId: 'c1', senderId: 'u1', text: '¿Vas al playdate del domingo en Ciutadella?', timestamp: '14:28', read: true },
  { id: 'm4', chatId: 'c1', senderId: CURRENT_USER_ID, text: 'Me encantaría, pero estoy en México 😅', timestamp: '14:30', read: true },
  { id: 'm5', chatId: 'c1', senderId: 'u1', text: '¡El domingo hay playdate con 8 salchis! 🐾', timestamp: '14:32', read: false },
  { id: 'm6', chatId: 'c2', senderId: 'u3', text: 'Mirá este short de Mochi durmiendo boca arriba', timestamp: '11:00', read: true },
  { id: 'm7', chatId: 'c2', senderId: CURRENT_USER_ID, text: 'Jajaja eso es peak salchicha content', timestamp: '11:30', read: true },
  { id: 'm8', chatId: 'c2', senderId: 'u3', text: 'Mochi durmió en posición banana otra vez 😂', timestamp: '12:15', read: true },
  { id: 'm9', chatId: 'c3', senderId: 'u8', text: 'Te paso la calculadora de ración actualizada', timestamp: 'ayer', read: true },
]

export const initialRatings = [
  { fromUserId: 'u2', toUserId: 'u1', score: 5, comment: 'Greta y Greta se llevan genial en playdates', date: '2026-06-15' },
  { fromUserId: 'u3', toUserId: 'u1', score: 4, date: '2026-06-10' },
  { fromUserId: 'u4', toUserId: 'u1', score: 5, date: '2026-06-08' },
  { fromUserId: CURRENT_USER_ID, toUserId: 'u3', score: 5, comment: 'Los shorts de Mochi son oro puro 🌭', date: '2026-06-18' },
  { fromUserId: 'u1', toUserId: 'u3', score: 5, date: '2026-06-12' },
  { fromUserId: 'u5', toUserId: 'u8', score: 4, date: '2026-06-14' },
  { fromUserId: 'u6', toUserId: 'u8', score: 5, date: '2026-06-11' },
  { fromUserId: CURRENT_USER_ID, toUserId: 'u4', score: 5, comment: 'Croco es una leyenda en Lagos', date: '2026-06-19' },
  { fromUserId: 'u10', toUserId: 'u13', score: 5, comment: 'Cruzas súper responsables', date: '2026-06-17' },
  { fromUserId: 'u2', toUserId: 'u14', score: 5, comment: 'Baguette vs escaleras = comedia pura', date: '2026-06-16' },
]

export const initialContacts = ['u1', 'u3', 'u8']