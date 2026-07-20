import type { Variant } from '@/types'
import { getMetafieldValue, formatPrice } from '@/lib/cosmic'

interface VariantListProps {
  variants: Variant[]
}

export default function VariantList({ variants }: VariantListProps) {
  if (!variants || variants.length === 0) {
    return null
  }

  return (
    <div className="space-y-3">
      <h3 className="text-lg font-semibold text-gray-900">Available Options</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {variants.map((variant) => {
          const name = getMetafieldValue(variant.metadata?.variant_name) || variant.title
          const optionValue = getMetafieldValue(variant.metadata?.option_value)
          const adjustment = variant.metadata?.price_adjustment
          const sku = getMetafieldValue(variant.metadata?.sku)

          return (
            <div
              key={variant.id}
              className="border border-gray-200 rounded-lg p-3 flex items-center justify-between"
            >
              <div>
                <p className="font-medium text-gray-900">{name}</p>
                {optionValue && <p className="text-sm text-gray-500">{optionValue}</p>}
                {sku && <p className="text-xs text-gray-400 mt-0.5">SKU: {sku}</p>}
              </div>
              {typeof adjustment === 'number' && adjustment !== 0 && (
                <span className="text-sm font-semibold text-brand-600">
                  {adjustment > 0 ? '+' : ''}
                  {formatPrice(adjustment)}
                </span>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}