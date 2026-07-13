// app/services/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getService } from '@/lib/cosmic'
import { getMetafieldValue } from '@/lib/cosmic'

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const service = await getService(slug)

  if (!service) {
    notFound()
  }

  const title = getMetafieldValue(service.metadata?.title) || service.title
  const shortDescription = getMetafieldValue(service.metadata?.short_description)
  const icon = getMetafieldValue(service.metadata?.icon)
  const details = getMetafieldValue(service.metadata?.details)
  const image = service.metadata?.image

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Link href="/services" className="text-sm font-semibold text-brand-600 hover:text-brand-700">
        ← Back to Services
      </Link>
      <div className="mt-6">
        {icon && <div className="text-4xl">{icon}</div>}
        <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-gray-900">{title}</h1>
        {shortDescription && <p className="mt-4 text-lg text-gray-600">{shortDescription}</p>}
      </div>
      {image && (
        <img
          src={`${image.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
          alt={title}
          width={800}
          height={400}
          className="mt-8 w-full rounded-2xl object-cover"
        />
      )}
      {details && (
        <div
          className="prose prose-lg mt-8 max-w-none text-gray-700"
          dangerouslySetInnerHTML={{ __html: details }}
        />
      )}
    </div>
  )
}