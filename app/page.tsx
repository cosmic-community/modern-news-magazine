import { cosmic, hasStatus } from '@/lib/cosmic'
import { Article } from '@/types'
import ArticleCard from '@/components/ArticleCard'
import Link from 'next/link'

export const revalidate = 60 // Revalidate every 60 seconds

async function getArticles(): Promise<Article[]> {
  try {
    const response = await cosmic.objects
      .find({ type: 'articles' })
      .props(['id', 'title', 'slug', 'metadata'])
      .depth(1)
    
    // Manual sorting by published date (newest first)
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

export default async function HomePage() {
  const articles = await getArticles()
  const featuredArticle = articles[0]
  const recentArticles = articles.slice(1, 7)
  
  if (!featuredArticle) {
    return (
      <div className="container mx-auto px-4 py-16 text-center">
        <h2 className="text-2xl font-bold text-gray-600">No articles available</h2>
        <p className="text-gray-500 mt-2">Check back soon for new content!</p>
      </div>
    )
  }

  return (
    <div className="bg-gray-50">
      {/* Hero Section with Featured Article */}
      <section className="bg-white border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="grid md:grid-cols-2 gap-8 items-center">
            <div>
              <Link 
                href={`/articles/${featuredArticle.slug}`}
                className="block group"
              >
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4 group-hover:text-blue-600 transition-colors">
                  {featuredArticle.metadata.headline}
                </h1>
                {featuredArticle.metadata.subheading && (
                  <p className="text-xl text-gray-600 mb-6">
                    {featuredArticle.metadata.subheading}
                  </p>
                )}
                <div className="flex items-center gap-4 text-sm text-gray-500">
                  {featuredArticle.metadata.category && (
                    <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-medium">
                      {featuredArticle.metadata.category.title}
                    </span>
                  )}
                  {featuredArticle.metadata.author && (
                    <span>{featuredArticle.metadata.author.metadata.name}</span>
                  )}
                  {featuredArticle.metadata.published_date && (
                    <span>
                      {new Date(featuredArticle.metadata.published_date).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })}
                    </span>
                  )}
                </div>
              </Link>
            </div>
            {featuredArticle.metadata.featured_image && (
              <Link 
                href={`/articles/${featuredArticle.slug}`}
                className="block group"
              >
                <img
                  src={`${featuredArticle.metadata.featured_image.imgix_url}?w=1200&h=800&fit=crop&auto=format,compress`}
                  alt={featuredArticle.metadata.headline}
                  className="w-full h-96 object-cover rounded-lg shadow-lg group-hover:shadow-xl transition-shadow"
                  width="600"
                  height="400"
                />
              </Link>
            )}
          </div>
        </div>
      </section>

      {/* Recent Articles Grid */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8">Latest Articles</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {recentArticles.map((article) => (
            <ArticleCard key={article.id} article={article} />
          ))}
        </div>
        
        {recentArticles.length === 0 && (
          <p className="text-center text-gray-500 py-8">
            No more articles available at this time.
          </p>
        )}
      </section>
    </div>
  )
}