import Link from 'next/link'
import { BlogPost } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function BlogCard({ post }: { post: BlogPost }) {
  const title = getMetafieldValue(post.metadata?.title) || post.title
  const excerpt = getMetafieldValue(post.metadata?.excerpt)
  const featuredImage = post.metadata?.featured_image
  const publishDate = getMetafieldValue(post.metadata?.publish_date)
  const author = post.metadata?.author

  const formattedDate = publishDate
    ? new Date(publishDate).toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      })
    : ''

  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      {featuredImage && (
        <img
          src={`${featuredImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
          alt={title}
          width={400}
          height={225}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600">
          {title}
        </h3>
        {excerpt && <p className="mt-2 line-clamp-3 flex-1 text-sm text-gray-600">{excerpt}</p>}
        <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
          {author && <span>{getMetafieldValue(author.metadata?.name) || author.title}</span>}
          {author && formattedDate && <span>•</span>}
          {formattedDate && <span>{formattedDate}</span>}
        </div>
      </div>
    </Link>
  )
}