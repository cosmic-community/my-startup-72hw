import { PricingTier } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function PricingCard({ tier }: { tier: PricingTier }) {
  const name = getMetafieldValue(tier.metadata?.name) || tier.title
  const price = getMetafieldValue(tier.metadata?.price)
  const period = getMetafieldValue(tier.metadata?.billing_period)
  const description = getMetafieldValue(tier.metadata?.description)
  const featuresIncluded = getMetafieldValue(tier.metadata?.features_included)
  const highlighted = tier.metadata?.highlighted === true
  const buttonLabel = getMetafieldValue(tier.metadata?.button_label) || 'Get Started'

  const featureList = featuresIncluded
    ? featuresIncluded.split('\n').filter((f) => f.trim().length > 0)
    : []

  return (
    <div
      className={`flex flex-col rounded-2xl border p-8 shadow-sm ${
        highlighted
          ? 'border-brand-600 bg-brand-50 ring-2 ring-brand-600'
          : 'border-gray-100 bg-white'
      }`}
    >
      {highlighted && (
        <span className="mb-4 inline-block w-fit rounded-full bg-brand-600 px-3 py-1 text-xs font-semibold text-white">
          Most Popular
        </span>
      )}
      <h3 className="text-xl font-bold text-gray-900">{name}</h3>
      <div className="mt-4 flex items-baseline gap-1">
        <span className="text-4xl font-extrabold text-gray-900">{price}</span>
        {period && <span className="text-sm text-gray-500">/{period}</span>}
      </div>
      {description && <p className="mt-3 text-sm text-gray-600">{description}</p>}
      {featureList.length > 0 && (
        <ul className="mt-6 flex-1 space-y-3">
          {featureList.map((feat, idx) => (
            <li key={idx} className="flex items-start gap-2 text-sm text-gray-700">
              <span className="mt-0.5 text-brand-600">✓</span>
              {feat}
            </li>
          ))}
        </ul>
      )}
      <button
        className={`mt-8 rounded-lg px-6 py-3 text-sm font-semibold transition-colors ${
          highlighted
            ? 'bg-brand-600 text-white hover:bg-brand-700'
            : 'border border-gray-300 bg-white text-gray-900 hover:bg-gray-50'
        }`}
      >
        {buttonLabel}
      </button>
    </div>
  )
}