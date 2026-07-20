import Link from 'next/link'
import type { Product } from '@/types'
import { getMetafieldValue, formatPrice } from '@/lib/cosmic'

interface ProductCardProps {
  product: Product
}

export default function ProductCard({ product }: ProductCardProps) {
  const name = getMetafieldValue(product.metadata?.product_name) || product.title
  const image = product.metadata?.featured_image
  const price = product.metadata?.price
  const inStock = product.metadata?.in_stock
  const category = product.metadata?.category

  return (
    <Link
      href={`/products/${product.slug}`}
      className="group block bg-white rounded-xl border border-gray-200 overflow-hidden hover:shadow-lg hover:-translate-y-1 transition-all duration-200"
    >
      <div className="aspect-square bg-gray-100 overflow-hidden">
        {image ? (
          <img
            src={`${image.imgix_url}?w=600&h=600&fit=crop&auto=format,compress`}
            alt={name}
            width={300}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-gray-300 text-5xl">
            🛍️
          </div>
        )}
      </div>
      <div className="p-4">
        {category && (
          <span className="text-xs font-medium text-brand-600 uppercase tracking-wide">
            {getMetafieldValue(category.metadata?.name) || category.title}
          </span>
        )}
        <h3 className="mt-1 text-base font-semibold text-gray-900 line-clamp-1">{name}</h3>
        <div className="mt-2 flex items-center justify-between">
          <span className="text-lg font-bold text-gray-900">{formatPrice(price)}</span>
          {inStock ? (
            <span className="text-xs font-medium text-green-700 bg-green-100 px-2 py-0.5 rounded-full">
              In Stock
            </span>
          ) : (
            <span className="text-xs font-medium text-red-700 bg-red-100 px-2 py-0.5 rounded-full">
              Out of Stock
            </span>
          )}
        </div>
      </div>
    </Link>
  )
}