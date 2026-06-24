import { Star } from 'lucide-react'

interface RatingStarsProps {
  rating: number
  max?: number
  size?: number
  interactive?: boolean
  onRate?: (score: number) => void
}

export function RatingStars({ rating, max = 5, size = 16, interactive = false, onRate }: RatingStarsProps) {
  return (
    <div className="flex items-center gap-0.5">
      {Array.from({ length: max }, (_, i) => {
        const filled = i < Math.floor(rating)
        const half = !filled && i < rating
        return (
          <button
            key={i}
            type="button"
            disabled={!interactive}
            onClick={() => onRate?.(i + 1)}
            className={interactive ? 'cursor-pointer hover:scale-125 transition-transform' : 'cursor-default'}
          >
            <Star
              size={size}
              className={
                filled
                  ? 'fill-star text-star'
                  : half
                    ? 'fill-star/50 text-star'
                    : 'fill-border text-border'
              }
            />
          </button>
        )
      })}
    </div>
  )
}