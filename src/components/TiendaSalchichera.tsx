import { useState } from 'react'
import { ExternalLink, ShoppingBag, Star, Lock } from 'lucide-react'
import { AFFILIATE_PRODUCTS, CATEGORY_LABELS, type ProductCategory } from '../data/affiliateProducts'
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card'
import { Badge } from './ui/Badge'
import { Button } from './Button'

interface TiendaSalchicheraProps {
  isPremium: boolean
  onUpgrade: () => void
  searchQuery?: string
}

const CATEGORIES: (ProductCategory | 'all')[] = ['all', 'food', 'accessories', 'health', 'toys', 'beds']

export function TiendaSalchichera({ isPremium, onUpgrade, searchQuery = '' }: TiendaSalchicheraProps) {
  const [category, setCategory] = useState<ProductCategory | 'all'>('all')
  const q = searchQuery.trim().toLowerCase()

  const filtered = AFFILIATE_PRODUCTS.filter(p => {
    if (category !== 'all' && p.category !== category) return false
    if (p.premiumOnly && !isPremium) return false
    if (q && !p.name.toLowerCase().includes(q) && !p.description.toLowerCase().includes(q)) return false
    return true
  })

  const lockedCount = AFFILIATE_PRODUCTS.filter(p => p.premiumOnly && !isPremium).length

  return (
    <div className="flex-1 app-scroll min-h-0">
      <header className="px-5 lg:px-8 pt-6 pb-5 border-b border-border/60 bg-surface/60">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-12 h-12 rounded-2xl bg-primary-light flex items-center justify-center">
            <ShoppingBag size={22} className="text-primary" />
          </div>
          <div>
            <p className="section-label">Afiliados Amazon & más</p>
            <h1 className="hero-title text-ink">Tienda Salchichera</h1>
          </div>
        </div>
        <p className="text-sm text-muted font-medium max-w-lg">
          Lo mejor para tu salchicha. Links afiliados — nos ayudás a mantener la app gratis 🌭
        </p>
        {!isPremium && lockedCount > 0 && (
          <button
            type="button"
            onClick={onUpgrade}
            className="mt-3 flex items-center gap-2 text-xs font-semibold text-amber-700 bg-amber-50 border border-amber-200 rounded-xl px-3 py-2 hover:bg-amber-100 transition-colors"
          >
            <Lock size={12} />
            {lockedCount} productos exclusivos Premium — desbloqueá por $4.99/mes
          </button>
        )}
      </header>

      <div className="chip-strip px-5 lg:px-8 py-3 border-b border-border-light bg-surface sticky top-0 z-10">
        {CATEGORIES.map(cat => (
          <Button
            key={cat}
            size="xs"
            variant={category === cat ? 'pillActive' : 'pill'}
            onClick={() => setCategory(cat)}
            className="whitespace-nowrap shrink-0"
          >
            {cat === 'all' ? 'Todo' : CATEGORY_LABELS[cat]}
          </Button>
        ))}
      </div>

      <div className="p-5 lg:px-8 lg:py-6 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
        {filtered.map(product => (
          <Card key={product.id} hover className="overflow-hidden flex flex-col">
            <CardHeader className="!pb-0">
              <div className="flex items-start justify-between gap-2">
                <div className="w-14 h-14 rounded-2xl bg-app-secondary flex items-center justify-center text-3xl shrink-0">
                  {product.emoji}
                </div>
                <div className="flex flex-col items-end gap-1">
                  {product.badge && <Badge variant="premium">{product.badge}</Badge>}
                  {product.premiumOnly && <Badge variant="premium">👑 Premium</Badge>}
                </div>
              </div>
            </CardHeader>
            <CardContent className="flex-1 flex flex-col">
              <CardTitle className="mb-1">{product.name}</CardTitle>
              <p className="text-xs text-muted leading-relaxed mb-3 flex-1">{product.description}</p>
              <div className="flex items-center gap-1 mb-2">
                <Star size={12} className="text-star fill-star" />
                <span className="text-xs font-semibold text-ink">{product.rating}</span>
                <span className="text-[10px] text-muted ml-1">· {product.store}</span>
              </div>
              <div className="flex items-baseline gap-2 mb-3">
                <span className="text-lg font-bold text-primary tabular-nums">{product.price}</span>
                {product.originalPrice && (
                  <span className="text-xs text-muted line-through">{product.originalPrice}</span>
                )}
              </div>
              <a
                href={product.affiliateUrl}
                target="_blank"
                rel="noopener noreferrer sponsored"
                className="inline-flex items-center justify-center gap-2 w-full py-2.5 px-4 bg-primary text-white text-sm font-semibold rounded-xl hover:bg-primary-dark transition-colors"
              >
                Ver en {product.store}
                <ExternalLink size={14} />
              </a>
            </CardContent>
          </Card>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="flex flex-col items-center justify-center py-20 text-center px-8">
          <p className="text-4xl mb-3">🛒</p>
          <p className="font-bold text-ink">Sin productos en esta categoría</p>
        </div>
      )}

      <p className="text-[10px] text-muted text-center px-8 pb-8">
        Enlaces de afiliado. SalchiChat puede recibir comisión sin costo extra para vos.
      </p>
    </div>
  )
}