export type ProductCategory = 'food' | 'accessories' | 'health' | 'toys' | 'beds'

export interface AffiliateProduct {
  id: string
  name: string
  description: string
  price: string
  originalPrice?: string
  emoji: string
  category: ProductCategory
  affiliateUrl: string
  store: 'Amazon' | 'Mercado Libre' | 'Chewy'
  rating: number
  badge?: string
  premiumOnly?: boolean
}

export const AFFILIATE_PRODUCTS: AffiliateProduct[] = [
  {
    id: 'p1',
    name: 'Royal Canin Dachshund Adult',
    description: 'Croquetas formuladas para salchicha adulta. Digestión y peso ideal.',
    price: '$42.99',
    originalPrice: '$49.99',
    emoji: '🍖',
    category: 'food',
    affiliateUrl: 'https://www.amazon.com/s?k=royal+canin+dachshund',
    store: 'Amazon',
    rating: 4.8,
    badge: 'Top ventas',
  },
  {
    id: 'p2',
    name: 'Arnés anti-tirones salchicha',
    description: 'Arnés en H para columna. Tallas mini, standard y kaninchen.',
    price: '$18.50',
    emoji: '🦺',
    category: 'accessories',
    affiliateUrl: 'https://www.amazon.com/s?k=dachshund+harness',
    store: 'Amazon',
    rating: 4.6,
    badge: 'Recomendado',
  },
  {
    id: 'p3',
    name: 'Cama ortopédica memory foam',
    description: 'Protege la espalda de tu salchi. Funda lavable, antideslizante.',
    price: '$34.99',
    originalPrice: '$44.99',
    emoji: '🛏️',
    category: 'beds',
    affiliateUrl: 'https://www.amazon.com/s?k=dachshund+orthopedic+bed',
    store: 'Amazon',
    rating: 4.9,
    badge: '-20%',
  },
  {
    id: 'p4',
    name: 'Rampas para sofá y cama',
    description: 'Evita saltos que dañan la columna. Madera antideslizante.',
    price: '$59.00',
    emoji: '🪜',
    category: 'health',
    affiliateUrl: 'https://www.amazon.com/s?k=dog+stairs+dachshund',
    store: 'Amazon',
    rating: 4.7,
    badge: 'Salud',
  },
  {
    id: 'p5',
    name: 'Juguete interactivo puzzle',
    description: 'Estimula mente y reduce ansiedad. Ideal para salchis inteligentes.',
    price: '$12.99',
    emoji: '🧩',
    category: 'toys',
    affiliateUrl: 'https://www.amazon.com/s?k=dog+puzzle+toy+small',
    store: 'Amazon',
    rating: 4.5,
  },
  {
    id: 'p6',
    name: 'Suplemento articulaciones + IVDD',
    description: 'Glucosamina y condroitina. Prevención hernia de disco.',
    price: '$27.99',
    emoji: '💊',
    category: 'health',
    affiliateUrl: 'https://www.amazon.com/s?k=dog+joint+supplement+small+breed',
    store: 'Amazon',
    rating: 4.8,
    badge: 'Vet approved',
    premiumOnly: true,
  },
  {
    id: 'p7',
    name: 'Abrigo impermeable salchicha',
    description: 'Corte largo para panza. Reflectante para paseos nocturnos.',
    price: '$22.00',
    emoji: '🧥',
    category: 'accessories',
    affiliateUrl: 'https://www.mercadolibre.com.ar/dachshund',
    store: 'Mercado Libre',
    rating: 4.4,
  },
  {
    id: 'p8',
    name: 'Dieta BARF congelada premium',
    description: 'Pollo + verduras. Receta BARF para salchichas activas.',
    price: '$38.00',
    emoji: '🥩',
    category: 'food',
    affiliateUrl: 'https://www.chewy.com/s?query=raw+dog+food+small+breed',
    store: 'Chewy',
    rating: 4.7,
    badge: 'BARF',
    premiumOnly: true,
  },
]

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  food: 'Comida',
  accessories: 'Accesorios',
  health: 'Salud',
  toys: 'Juguetes',
  beds: 'Camas',
}