import { Author } from '@/types'
import Link from 'next/link'

interface AuthorCardProps {
  author: Author
}

export default function AuthorCard({ author }: AuthorCardProps) {
  return (
    <Link
      href={`/authors/${author.slug}`}
      className="flex items-center gap-3 p-4 bg-white rounded-lg border hover:shadow-md transition-shadow"
    >
      {author.metadata.photo && (
        <img
          src={`${author.metadata.photo.imgix_url}?w=192&h=192&fit=crop&auto=format,compress`}
          alt={author.metadata.name}
          className="w-16 h-16 rounded-full object-cover flex-shrink-0"
          width="64"
          height="64"
        />
      )}
      <div>
        <h3 className="font-semibold text-gray-900 hover:text-blue-600">
          {author.metadata.name}
        </h3>
        {author.metadata.bio && (
          <p className="text-sm text-gray-600 line-clamp-2">
            {author.metadata.bio}
          </p>
        )}
      </div>
    </Link>
  )
}