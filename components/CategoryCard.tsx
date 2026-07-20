import Link from 'next/link'
import type { Category } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

interface CategoryCardProps {
  category: Category
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const name = getMetafieldValue(category.metadata?.name) || category.title
  const description = getMetafieldValue(category.metadata?.description)
  const image = category.metadata?.category_image

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative block rounded-xl overflow-hidden h-48 border border-gray-200"
    >
      {image ? (
        <img
          src={`${image.imgix_url}?w=800&h=400&fit=crop&auto=format,compress`}
          alt={name}
          width={400}
          height={200}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      ) : (
        <div className="w-full h-full bg-gradient-to-br from-brand-400 to-brand-700" />
      )}
      <div className="absolute inset-0 bg-black/40 flex flex-col justify-end p-5">
        <h3 className="text-xl font-bold text-white">{name}</h3>
        {description && (
          <p className="mt-1 text-sm text-white/80 line-clamp-1">{description}</p>
        )}
      </div>
    </Link>
  )
}