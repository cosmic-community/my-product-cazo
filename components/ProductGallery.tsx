'use client'

import { useState } from 'react'
import type { CosmicImage } from '@/types'

interface ProductGalleryProps {
  featured?: CosmicImage
  gallery?: CosmicImage[]
  alt: string
}

export default function ProductGallery({ featured, gallery, alt }: ProductGalleryProps) {
  const images: CosmicImage[] = []
  if (featured) images.push(featured)
  if (gallery && gallery.length > 0) {
    gallery.forEach((img) => {
      if (img && img.imgix_url) images.push(img)
    })
  }

  const [activeIndex, setActiveIndex] = useState(0)

  if (images.length === 0) {
    return (
      <div className="aspect-square bg-gray-100 rounded-xl flex items-center justify-center text-gray-300 text-6xl">
        🛍️
      </div>
    )
  }

  const active = images[activeIndex]

  return (
    <div>
      <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
        {active && (
          <img
            src={`${active.imgix_url}?w=1000&h=1000&fit=crop&auto=format,compress`}
            alt={alt}
            width={500}
            height={500}
            className="w-full h-full object-cover"
          />
        )}
      </div>
      {images.length > 1 && (
        <div className="mt-4 grid grid-cols-5 gap-2">
          {images.map((img, index) => (
            <button
              key={index}
              onClick={() => setActiveIndex(index)}
              className={`aspect-square rounded-lg overflow-hidden border-2 transition-colors ${
                index === activeIndex ? 'border-brand-600' : 'border-transparent'
              }`}
            >
              <img
                src={`${img.imgix_url}?w=200&h=200&fit=crop&auto=format,compress`}
                alt={`${alt} thumbnail ${index + 1}`}
                width={100}
                height={100}
                className="w-full h-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}