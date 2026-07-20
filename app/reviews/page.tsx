import type { Metadata } from 'next'
import { getReviews } from '@/lib/cosmic'
import ReviewCard from '@/components/ReviewCard'

export const metadata: Metadata = {
  title: 'Reviews | Tech Experts',
  description: 'Read what our customers are saying about Tech Experts products.',
}

export default async function ReviewsPage() {
  const reviews = await getReviews()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Customer Reviews</h1>
      <p className="mt-2 text-gray-500">What our customers are saying</p>

      {reviews.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} showProduct />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-gray-500">No reviews yet.</p>
      )}
    </div>
  )
}