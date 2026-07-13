import SectionHeading from '@/components/SectionHeading'
import BlogCard from '@/components/BlogCard'
import { getBlogPosts } from '@/lib/cosmic'

export const metadata = {
  title: 'Blog — My Startup',
}

export default async function BlogPage() {
  const posts = await getBlogPosts()

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Insights"
        title="Our Blog"
        subtitle="News, updates, and thoughts from the My Startup team."
      />
      {posts.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No blog posts available yet.</p>
      )}
    </div>
  )
}