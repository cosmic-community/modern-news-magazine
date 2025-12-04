// app/categories/[slug]/page.tsx
import { cosmic, hasStatus } from '@/lib/cosmic'
import { Article, Category } from '@/types'
import { notFound } from 'next/navigation'
import ArticleCard from '@/components/ArticleCard'

async function getCategory(slug: string): Promise<Category | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'categories',
      slug
    })
    
    return response.object as Category
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch category')
  }
}

async function getCategoryArticles(categoryId: string): Promise<Article[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'articles',
        'metadata.category': categoryId
      })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    const articles = response.objects as Article[]
    return articles.sort((a, b) => {
      const dateA = new Date(a.metadata?.published_date || '').getTime()
      const dateB = new Date(b.metadata?.published_date || '').getTime()
      return dateB - dateA
    })
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return []
    }
    throw new Error('Failed to fetch articles')
  }
}

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const category = await getCategory(slug)
  
  if (!category) {
    notFound()
  }
  
  const articles = await getCategoryArticles(category.id)

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12">
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {category.metadata.name}
          </h1>
          {category.metadata.description && (
            <p className="text-xl text-gray-600">
              {category.metadata.description}
            </p>
          )}
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        {articles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">
              No articles in this category yet.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}