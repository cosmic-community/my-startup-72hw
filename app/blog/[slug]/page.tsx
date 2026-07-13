// app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getBlogPost, getMetafieldValue } from '@/lib/cosmic'

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getBlogPost(slug)

  if (!post) {
    notFound()
  }

  const title = getMetafieldValue(post.metadata?.title) || post.title
  const content = getMetafieldValue(post.metadata?.content)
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

  const authorName = author
    ? getMetafieldValue(author.metadata?.name) || author.title
    : ''
  const authorPhoto = author?.metadata?.photo

  return (
    <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/blog" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
        ← Back to Blog
      </Link>
      <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-gray-900">{title}</h1>
      <div className="mt-4 flex items-center gap-3 text-sm text-gray-500">
        {authorPhoto && (
          <img
            src={`${authorPhoto.imgix_url}?w=64&h=64&fit=crop&auto=format,compress`}
            alt={authorName}
            width={32}
            height={32}
            className="h-8 w-8 rounded-full object-cover"
          />
        )}
        {authorName && <span>{authorName}</span>}
        {authorName && formattedDate && <span>•</span>}
        {formattedDate && <span>{formattedDate}</span>}
      </div>
      {featuredImage && (
        <img
          src={`${featuredImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
          alt={title}
          width={800}
          height={400}
          className="mt-8 w-full rounded-2xl object-cover"
        />
      )}
      {content && (
        <div
          className="prose prose-lg mt-8 max-w-none text-gray-700"
          dangerouslySetInnerHTML={{ __html: content }}
        />
      )}
    </article>
  )
}