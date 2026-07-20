import type { Review, Product } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'
import StarRating from '@/components/StarRating'

interface ReviewCardProps {
  review: Review
  showProduct?: boolean
}

export default function ReviewCard({ review, showProduct = false }: ReviewCardProps) {
  const reviewer = getMetafieldValue(review.metadata?.reviewer_name) || 'Anonymous'
  const rating = review.metadata?.rating ?? 0
  const text = getMetafieldValue(review.metadata?.review_text)
  const product = review.metadata?.product

  const productName =
    product && typeof product === 'object'
      ? getMetafieldValue((product as Product).metadata?.product_name) || (product as Product).title
      : ''

  return (
    <div className="bg-white rounded-xl border border-gray-200 p-5">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-gray-900">{reviewer}</span>
        <StarRating rating={rating} size="sm" />
      </div>
      {showProduct && productName && (
        <p className="mt-1 text-xs text-brand-600 font-medium">on {productName}</p>
      )}
      {text && <p className="mt-3 text-sm text-gray-600 leading-relaxed">{text}</p>}
    </div>
  )
}