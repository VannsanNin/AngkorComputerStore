import { Star } from 'lucide-react'

export default function StarRating({ rating = 0, size = 16, showNumber = false, count = null }) {
  const rounded = Math.round(rating * 2) / 2

  return (
    <div className="flex items-center gap-1">
      <div className="flex items-center">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={size}
            className={
              star <= rounded
                ? 'text-yellow-400 fill-yellow-400'
                : star - 0.5 === rounded
                ? 'text-yellow-400 fill-yellow-400 opacity-50'
                : 'text-gray-300 fill-gray-300'
            }
          />
        ))}
      </div>
      {showNumber && (
        <span className="text-sm font-medium text-navy-700">{rating.toFixed(1)}</span>
      )}
      {count !== null && (
        <span className="text-xs text-gray-500">({count})</span>
      )}
    </div>
  )
}
