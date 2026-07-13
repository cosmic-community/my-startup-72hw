import Link from 'next/link'
import { Service } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function ServiceCard({ service }: { service: Service }) {
  const title = getMetafieldValue(service.metadata?.title) || service.title
  const shortDescription = getMetafieldValue(service.metadata?.short_description)
  const icon = getMetafieldValue(service.metadata?.icon)
  const image = service.metadata?.image

  return (
    <Link
      href={`/services/${service.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      {image && (
        <img
          src={`${image.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
          alt={title}
          width={400}
          height={225}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        {icon && <div className="mb-3 text-2xl">{icon}</div>}
        <h3 className="text-lg font-semibold text-gray-900 group-hover:text-brand-600">
          {title}
        </h3>
        {shortDescription && (
          <p className="mt-2 flex-1 text-sm text-gray-600">{shortDescription}</p>
        )}
        <span className="mt-4 text-sm font-semibold text-brand-600">Learn more →</span>
      </div>
    </Link>
  )
}