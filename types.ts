// Base Cosmic object interface
export interface CosmicObject {
  id: string;
  slug: string;
  title: string;
  content?: string;
  metadata: Record<string, any>;
  type: string;
  created_at: string;
  modified_at: string;
  thumbnail?: string;
}

// Image structure returned by Cosmic file metafields
export interface CosmicImage {
  url: string;
  imgix_url: string;
}

// Category object
export interface Category extends CosmicObject {
  type: 'categories';
  metadata: {
    name?: string;
    description?: string;
    category_image?: CosmicImage;
  };
}

// Product object
export interface Product extends CosmicObject {
  type: 'products';
  metadata: {
    product_name?: string;
    description?: string;
    price?: number;
    sku?: string;
    featured_image?: CosmicImage;
    gallery?: CosmicImage[];
    category?: Category;
    in_stock?: boolean;
  };
}

// Variant object
export interface Variant extends CosmicObject {
  type: 'variants';
  metadata: {
    variant_name?: string;
    option_value?: string;
    price_adjustment?: number;
    sku?: string;
    product?: Product | string;
  };
}

// Review object
export interface Review extends CosmicObject {
  type: 'reviews';
  metadata: {
    reviewer_name?: string;
    rating?: number;
    review_text?: string;
    product?: Product | string;
  };
}

// API response types
export interface CosmicResponse<T> {
  objects: T[];
  total: number;
  limit: number;
  skip: number;
}

// Type guards
export function isProduct(obj: CosmicObject): obj is Product {
  return obj.type === 'products';
}

export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories';
}