// TypeScript type definitions for Cosmic content

// Base Cosmic object interface
export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, any>
  type: string
  created_at: string
  modified_at: string
}

// Article type with full metadata structure
export interface Article extends CosmicObject {
  type: 'articles'
  metadata: {
    headline: string
    subheading?: string
    content: string
    featured_image?: {
      url: string
      imgix_url: string
    }
    author?: Author
    category?: Category
    published_date?: string
  }
}

// Author type with metadata
export interface Author extends CosmicObject {
  type: 'authors'
  metadata: {
    name: string
    bio?: string
    photo?: {
      url: string
      imgix_url: string
    }
    email?: string
    twitter_handle?: string
  }
}

// Category type with metadata
export interface Category extends CosmicObject {
  type: 'categories'
  metadata: {
    name: string
    description?: string
  }
}

// API response type
export interface CosmicResponse<T> {
  objects: T[]
  total: number
}

// Type guard functions for runtime type checking
export function isArticle(obj: CosmicObject): obj is Article {
  return obj.type === 'articles'
}

export function isAuthor(obj: CosmicObject): obj is Author {
  return obj.type === 'authors'
}

export function isCategory(obj: CosmicObject): obj is Category {
  return obj.type === 'categories'
}