import type { Metadata } from 'next'
import { getProducts } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

export const metadata: Metadata = {
  title: 'Products | Tech Experts',
  description: 'Browse all products at Tech Experts.',
}

export default async function ProductsPage() {
  const products = await getProducts()

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl font-bold text-gray-900">All Products</h1>
      <p className="mt-2 text-gray-500">{products.length} products available</p>

      {products.length > 0 ? (
        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      ) : (
        <p className="mt-8 text-gray-500">No products found.</p>
      )}
    </div>
  )
}