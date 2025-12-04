// app/articles/[slug]/page.tsx
import { cosmic, hasStatus } from '@/lib/cosmic'
import { Article } from '@/types'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

async function getArticle(slug: string): Promise<Article | null> {
  try {
    const response = await cosmic.objects.findOne({
      type: 'articles',
      slug
    }).depth(1)
    
    const article = response.object as Article
    
    if (!article || !article.metadata || !article.metadata.content) {
      return null
    }
    
    return article
  } catch (error) {
    if (hasStatus(error) && error.status === 404) {
      return null
    }
    throw new Error('Failed to fetch article')
  }
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const article = await getArticle(slug)
  
  if (!article) {
    notFound()
  }

  return (
    <article className="bg-white">
      {/* Article Header */}
      <header className="bg-gray-50 border-b">
        <div className="container mx-auto px-4 py-12 max-w-4xl">
          {article.metadata.category && (
            <Link 
              href={`/categories/${article.metadata.category.slug}`}
              className="inline-block bg-blue-100 text-blue-700 px-4 py-2 rounded-full text-sm font-medium hover:bg-blue-200 transition-colors mb-4"
            >
              {article.metadata.category.title}
            </Link>
          )}
          
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            {article.metadata.headline}
          </h1>
          
          {article.metadata.subheading && (
            <p className="text-xl text-gray-600 mb-6">
              {article.metadata.subheading}
            </p>
          )}
          
          <div className="flex items-center gap-4">
            {article.metadata.author && article.metadata.author.metadata.photo && (
              <img
                src={`${article.metadata.author.metadata.photo.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
                alt={article.metadata.author.metadata.name}
                className="w-12 h-12 rounded-full object-cover"
                width="48"
                height="48"
              />
            )}
            <div>
              {article.metadata.author && (
                <Link 
                  href={`/authors/${article.metadata.author.slug}`}
                  className="font-medium text-gray-900 hover:text-blue-600"
                >
                  {article.metadata.author.metadata.name}
                </Link>
              )}
              {article.metadata.published_date && (
                <p className="text-sm text-gray-500">
                  {new Date(article.metadata.published_date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </p>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Featured Image */}
      {article.metadata.featured_image && (
        <div className="container mx-auto px-4 py-8 max-w-4xl">
          <img
            src={`${article.metadata.featured_image.imgix_url}?w=2400&h=1600&fit=crop&auto=format,compress`}
            alt={article.metadata.headline}
            className="w-full h-96 md:h-[500px] object-cover rounded-lg shadow-lg"
            width="1200"
            height="800"
          />
        </div>
      )}

      {/* Article Content */}
      <div className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="prose prose-lg max-w-none">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {article.metadata.content}
          </ReactMarkdown>
        </div>
      </div>

      {/* Author Bio */}
      {article.metadata.author && article.metadata.author.metadata.bio && (
        <div className="container mx-auto px-4 py-8 max-w-4xl border-t">
          <div className="bg-gray-50 rounded-lg p-6">
            <h3 className="text-xl font-bold text-gray-900 mb-4">About the Author</h3>
            <div className="flex gap-4 items-start">
              {article.metadata.author.metadata.photo && (
                <img
                  src={`${article.metadata.author.metadata.photo.imgix_url}?w=192&h=192&fit=crop&auto=format,compress`}
                  alt={article.metadata.author.metadata.name}
                  className="w-16 h-16 rounded-full object-cover flex-shrink-0"
                  width="64"
                  height="64"
                />
              )}
              <div>
                <Link 
                  href={`/authors/${article.metadata.author.slug}`}
                  className="font-semibold text-lg text-gray-900 hover:text-blue-600"
                >
                  {article.metadata.author.metadata.name}
                </Link>
                <p className="text-gray-600 mt-1">
                  {article.metadata.author.metadata.bio}
                </p>
                {article.metadata.author.metadata.twitter_handle && (
                  <a 
                    href={`https://twitter.com/${article.metadata.author.metadata.twitter_handle.replace('@', '')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-blue-600 hover:text-blue-800 text-sm mt-2 inline-block"
                  >
                    {article.metadata.author.metadata.twitter_handle}
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </article>
  )
}