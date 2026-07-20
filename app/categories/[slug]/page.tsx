// app/categories/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import type { Metadata } from 'next'
import { getCategory, getProductsByCategory, getMetafieldValue } from '@/lib/cosmic'
import ProductCard from '@/components/ProductCard'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    return { title: 'Category Not Found | Tech Experts' }
  }

  const name = getMetafieldValue(category.metadata?.name) || category.title

  return {
    title: `${name} | Tech Experts`,
    description: getMetafieldValue(category.metadata?.description).slice(0, 160),
  }
}

export default async function CategoryDetailPage({ params }: PageProps) {
  const { slug } = await params
  const category = await getCategory(slug)

  if (!category) {
    notFound()
  }

  const products = await getProductsByCategory(category.id)

  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.category_image

  return (
    <div>
      {/* Category hero */}
      <div className="relative h-56 bg-brand-700 overflow-hidden">
        {image && (
          <img
            src={`${image.imgix_url}?w=1600&h=448&fit=crop&auto=format,compress`}
            alt={name}
            width={1600}
            height={448}
            className="w-full h-full object-cover opacity-60"
          />
        )}
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
          <h1 className="text-4xl font-extrabold text-white">{name}</h1>
          {description && <p className="mt-2 text-white/90 max-w-2xl">{description}</p>}
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <nav className="text-sm text-gray-500 mb-6">
          <Link href="/categories" className="hover:text-brand-600">
            Categories
          </Link>
          <span className="mx-2">/</span>
          <span className="text-gray-900">{name}</span>
        </nav>

        {products.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No products in this category yet.</p>
        )}
      </div>
    </div>
  )
}