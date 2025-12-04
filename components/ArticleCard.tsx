import { Article } from '@/types'
import Link from 'next/link'

interface ArticleCardProps {
  article: Article
}

export default function ArticleCard({ article }: ArticleCardProps) {
  return (
    <article className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition-shadow">
      {article.metadata.featured_image && (
        <Link href={`/articles/${article.slug}`} className="block">
          <img
            src={`${article.metadata.featured_image.imgix_url}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={article.metadata.headline}
            className="w-full h-48 object-cover"
            width="400"
            height="300"
          />
        </Link>
      )}
      
      <div className="p-6">
        {article.metadata.category && (
          <Link 
            href={`/categories/${article.metadata.category.slug}`}
            className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-xs font-medium hover:bg-blue-200 transition-colors mb-3"
          >
            {article.metadata.category.title}
          </Link>
        )}
        
        <Link href={`/articles/${article.slug}`}>
          <h3 className="text-xl font-bold text-gray-900 mb-2 hover:text-blue-600 transition-colors">
            {article.metadata.headline}
          </h3>
        </Link>
        
        {article.metadata.subheading && (
          <p className="text-gray-600 mb-4 line-clamp-2">
            {article.metadata.subheading}
          </p>
        )}
        
        <div className="flex items-center gap-2 text-sm text-gray-500">
          {article.metadata.author && (
            <>
              {article.metadata.author.metadata.photo && (
                <img
                  src={`${article.metadata.author.metadata.photo.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
                  alt={article.metadata.author.metadata.name}
                  className="w-6 h-6 rounded-full object-cover"
                  width="24"
                  height="24"
                />
              )}
              <Link 
                href={`/authors/${article.metadata.author.slug}`}
                className="hover:text-gray-900"
              >
                {article.metadata.author.metadata.name}
              </Link>
            </>
          )}
          {article.metadata.published_date && (
            <>
              <span>•</span>
              <time dateTime={article.metadata.published_date}>
                {new Date(article.metadata.published_date).toLocaleDateString('en-US', {
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric'
                })}
              </time>
            </>
          )}
        </div>
      </div>
    </article>
  )
}