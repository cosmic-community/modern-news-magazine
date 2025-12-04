// app/authors/[slug]/page.tsx
import { cosmic, hasStatus } from '@/lib/cosmic'
import { Article, Author } from '@/types'
import { notFound } from 'next/navigation'
import ArticleCard from '@/components/ArticleCard'

async function getAuthor(slug: string): Promise<Author | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'authors',
      slug
    })
    
    return response.object as Author
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch author')
  }
}

async function getAuthorArticles(authorId: string): Promise<Article[]> {
  try {
    const response = await cosmic.objects
      .find({
        type: 'articles',
        'metadata.author': authorId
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

export default async function AuthorPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const author = await getAuthor(slug)
  
  if (!author) {
    notFound()
  }
  
  const articles = await getAuthorArticles(author.id)

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-12">
          <div className="flex items-start gap-6">
            {author.metadata.photo && (
              <img
                src={`${author.metadata.photo.imgix_url}?w=384&h=384&fit=crop&auto=format,compress`}
                alt={author.metadata.name}
                className="w-32 h-32 rounded-full object-cover flex-shrink-0"
                width="128"
                height="128"
              />
            )}
            <div>
              <h1 className="text-4xl font-bold text-gray-900 mb-2">
                {author.metadata.name}
              </h1>
              {author.metadata.bio && (
                <p className="text-lg text-gray-600 mb-4">
                  {author.metadata.bio}
                </p>
              )}
              <div className="flex gap-4 text-sm">
                {author.metadata.email && (
                  <a 
                    href={`mailto:${author.metadata.email}`}
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {author.metadata.email}
                  </a>
                )}
                {author.metadata.twitter_handle && (
                  <a 
                    href={`https://twitter.com/${author.metadata.twitter_handle.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800"
                  >
                    {author.metadata.twitter_handle}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">
          Articles by {author.metadata.name}
        </h2>
        
        {articles.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article) => (
              <ArticleCard key={article.id} article={article} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <p className="text-xl text-gray-600">
              No articles published yet.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}