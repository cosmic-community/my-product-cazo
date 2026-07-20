# Tech Experts Store

![App Preview](https://imgix.cosmicjs.com/85912bc0-8480-11f1-890a-7b39a0258689-autopilot-photo-1627123424574-724758594e93-1784582295667.jpeg?w=1200&h=630&fit=crop&auto=format,compress)

A beautiful, modern e-commerce storefront built with Next.js 16 and [Cosmic](https://www.cosmicjs.com). Browse products, filter by category, explore product variants, and read customer reviews — all powered by your existing Cosmic content model.

## Features

- 🛍️ **Product Catalog** — Browse all products with pricing, SKU, and stock status
- 🏷️ **Category Pages** — Filter products by category with beautiful category imagery
- 🎨 **Product Variants** — View color/option variants with price adjustments
- ⭐ **Customer Reviews** — Star ratings and review text for each product
- 🔍 **Product Detail Pages** — Gallery images, descriptions, variants, and reviews in one place
- 📱 **Fully Responsive** — Optimized for mobile, tablet, and desktop
- ⚡ **Server Components** — Fast, secure server-side data fetching
- 🎯 **SEO Optimized** — Proper metadata and semantic markup

## Clone this Project

Want to create your own version of this project with all the content and structure? Clone this Cosmic bucket and code repository to get started instantly:

[![Clone this Project](https://img.shields.io/badge/Clone%20this%20Project-29abe2?style=for-the-badge&logo=cosmic&logoColor=white)](https://app.cosmicjs.com/projects/new?clone_bucket=6a5e904b5360a28861362980&clone_repository=6a5e91655360a288613629f5)

## Prompts

This application was built using the following prompts to generate the content structure and code:

### Content Model Prompt

> "Create content models for a SaaS product website with features, pricing tiers, documentation pages, and customer testimonials.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews
> name Tech Experts"

### Code Generation Prompt

> Build a Next.js application for an online business called "My Product". The content is managed in Cosmic CMS with the following object types: categories, products, variants, reviews. Create a beautiful, modern, responsive design with a homepage and pages for each content type.
>
> User instructions: An e-commerce store with products, categories, variants, and customer reviews. name Tech Experts

The app has been tailored to work with your existing Cosmic content structure and includes all the features requested above.

## Technologies Used

- [Next.js 16](https://nextjs.org) (App Router)
- [React 19](https://react.dev)
- [TypeScript](https://www.typescriptlang.org)
- [Tailwind CSS](https://tailwindcss.com)
- [Cosmic](https://www.cosmicjs.com/docs)

## Getting Started

### Prerequisites

- [Bun](https://bun.sh) or Node.js 18+
- A Cosmic account with a bucket containing `categories`, `products`, `variants`, and `reviews` object types

### Installation

1. Clone the repository
2. Install dependencies:

```bash
bun install
```

3. Set the following environment variables (added automatically when you deploy via Cosmic):

```
COSMIC_BUCKET_SLUG=your-bucket-slug
COSMIC_READ_KEY=your-read-key
COSMIC_WRITE_KEY=your-write-key
```

4. Run the development server:

```bash
bun run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## Cosmic SDK Examples

```typescript
import { cosmic } from '@/lib/cosmic'

// Fetch all products with related category data
const response = await cosmic.objects
  .find({ type: 'products' })
  .props(['id', 'title', 'slug', 'metadata'])
  .depth(1)

// Fetch a single product by slug
const product = await cosmic.objects
  .findOne({ type: 'products', slug: 'my-product' })
  .depth(1)

// Fetch reviews for a specific product
const reviews = await cosmic.objects
  .find({ type: 'reviews', 'metadata.product': productId })
  .depth(1)
```

## Cosmic CMS Integration

This application leverages the following Cosmic object types:

- **Categories** — `name`, `description`, `category_image`
- **Products** — `product_name`, `description`, `price`, `sku`, `featured_image`, `gallery`, `category`, `in_stock`
- **Variants** — `variant_name`, `option_value`, `price_adjustment`, `sku`, `product`
- **Reviews** — `reviewer_name`, `rating`, `review_text`, `product`

All data is fetched server-side using the [Cosmic SDK](https://www.cosmicjs.com/docs) with the `depth` parameter to include connected object data. Learn more in the [Cosmic docs](https://www.cosmicjs.com/docs).

## Deployment Options

### Vercel

1. Push your code to a Git repository
2. Import the project into [Vercel](https://vercel.com)
3. Add the `COSMIC_BUCKET_SLUG`, `COSMIC_READ_KEY`, and `COSMIC_WRITE_KEY` environment variables
4. Deploy

### Netlify

1. Push your code to a Git repository
2. Import the project into [Netlify](https://netlify.com)
3. Add the environment variables in Site Settings
4. Deploy

<!-- README_END -->