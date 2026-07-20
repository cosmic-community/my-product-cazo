// app/products/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getProduct, getVariantsByProduct, getReviewsByProduct, getMetafieldValue, formatPrice } from '@/lib/cosmic'
import ProductGallery from '@/components/ProductGallery'
import VariantList from '@/components/VariantList'
import ReviewCard from '@/components/ReviewCard'
import StarRating from '@/components/StarRating'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    return { title: 'Product Not Found | Tech Experts' }
  }

  const name = getMetafieldValue(product.metadata?.product_name) || product.title

  return {
    title: `${name} | Tech Experts`,
    description: getMetafieldValue(product.metadata?.description).slice(0, 160),
  }
}

export default async function ProductDetailPage({ params }: PageProps) {
  const { slug } = await params
  const product = await getProduct(slug)

  if (!product) {
    notFound()
  }

  const [variants, reviews] = await Promise.all([
    getVariantsByProduct(product.id),
    getReviewsByProduct(product.id),
  ])

  const name = getMetafieldValue(product.metadata?.product_name) || product.title
  const description = getMetafieldValue(product.metadata?.description)
  const price = product.metadata?.price
  const sku = getMetafieldValue(product.metadata?.sku)
  const inStock = product.metadata?.in_stock
  const category = product.metadata?.category

  const avgRating =
    reviews.length > 0
      ? reviews.reduce((sum, r) => sum + (r.metadata?.rating ?? 0), 0) / reviews.length
      : 0

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      {/* Breadcrumb */}
      <nav className="text-sm text-gray-500 mb-6">
        <Link href="/products" className="hover:text-brand-600">
          Products
        </Link>
        <span className="mx-2">/</span>
        <span className="text-gray-900">{name}</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
        <ProductGallery
          featured={product.metadata?.featured_image}
          gallery={product.metadata?.gallery}
          alt={name}
        />

        <div>
          {category && (
            <Link
              href={`/categories/${category.slug}`}
              className="text-sm font-medium text-brand-600 uppercase tracking-wide hover:text-brand-700"
            >
              {getMetafieldValue(category.metadata?.name) || category.title}
            </Link>
          )}
          <h1 className="mt-2 text-3xl font-bold text-gray-900">{name}</h1>

          {reviews.length > 0 && (
            <div className="mt-3 flex items-center gap-2">
              <StarRating rating={avgRating} />
              <span className="text-sm text-gray-500">
                {avgRating.toFixed(1)} ({reviews.length} review{reviews.length !== 1 ? 's' : ''})
              </span>
            </div>
          )}

          <div className="mt-5 flex items-center gap-4">
            <span className="text-3xl font-bold text-gray-900">{formatPrice(price)}</span>
            {inStock ? (
              <span className="text-sm font-medium text-green-700 bg-green-100 px-3 py-1 rounded-full">
                In Stock
              </span>
            ) : (
              <span className="text-sm font-medium text-red-700 bg-red-100 px-3 py-1 rounded-full">
                Out of Stock
              </span>
            )}
          </div>

          {sku && <p className="mt-3 text-sm text-gray-400">SKU: {sku}</p>}

          {description && (
            <div className="mt-6 text-gray-600 leading-relaxed whitespace-pre-line">
              {description}
            </div>
          )}

          {variants.length > 0 && (
            <div className="mt-8">
              <VariantList variants={variants} />
            </div>
          )}
        </div>
      </div>

      {/* Reviews */}
      <section className="mt-16">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">Customer Reviews</h2>
        {reviews.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {reviews.map((review) => (
              <ReviewCard key={review.id} review={review} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No reviews yet for this product.</p>
        )}
      </section>
    </div>
  )
}