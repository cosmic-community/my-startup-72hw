import { Feature } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function FeatureCard({ feature }: { feature: Feature }) {
  const title = getMetafieldValue(feature.metadata?.title) || feature.title
  const description = getMetafieldValue(feature.metadata?.description)
  const icon = getMetafieldValue(feature.metadata?.icon)

  return (
    <div className="rounded-2xl border border-gray-100 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
      {icon && <div className="mb-4 text-3xl">{icon}</div>}
      <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
      {description && <p className="mt-2 text-sm text-gray-600">{description}</p>}
    </div>
  )
}