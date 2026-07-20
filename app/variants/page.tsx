import type { Metadata } from 'next'
import Link from 'next/link'
import type { Product } from '@/types'
import { getVariants, getMetafieldValue, formatPrice } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Variants | Tech Experts',
  description: 'Browse all product variants at Tech Experts.',
}

export default async function VariantsPage() {
  const variants = await getVariants()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900">Product Variants</h1>
      <p className="mt-2 text-gray-500">{variants.length} variants available</p>

      {variants.length > 0 ? (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {variants.map((variant) => {
            const name = getMetafieldValue(variant.metadata?.variant_name) || variant.title
            const optionValue = getMetafieldValue(variant.metadata?.option_value)
            const adjustment = variant.metadata?.price_adjustment
            const sku = getMetafieldValue(variant.metadata?.sku)
            const product = variant.metadata?.product

            const linkedProduct =
              product && typeof product === 'object' ? (product as Product) : null

            return (
              <div key={variant.id} className="bg-white rounded-xl border border-gray-200 p-5">
                <div className="flex items-start justify-between">
                  <div>
                    <h3 className="font-semibold text-gray-900">{name}</h3>
                    {optionValue && <p className="text-sm text-gray-500 mt-0.5">{optionValue}</p>}
                  </div>
                  {typeof adjustment === 'number' && adjustment !== 0 && (
                    <span className="text-sm font-semibold text-brand-600">
                      {adjustment > 0 ? '+' : ''}
                      {formatPrice(adjustment)}
                    </span>
                  )}
                </div>
                {sku && <p className="mt-2 text-xs text-gray-400">SKU: {sku}</p>}
                {linkedProduct && (
                  <Link
                    href={`/products/${linkedProduct.slug}`}
                    className="mt-3 inline-block text-sm font-medium text-brand-600 hover:text-brand-700"
                  >
                    View{' '}
                    {getMetafieldValue(linkedProduct.metadata?.product_name) || linkedProduct.title} →
                  </Link>
                )}
              </div>
            )
          })}
        </div>
      ) : (
        <p className="mt-8 text-gray-500">No variants found.</p>
      )}
    </div>
  )
}