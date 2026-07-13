import { Testimonial } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function TestimonialCard({ testimonial }: { testimonial: Testimonial }) {
  const name = getMetafieldValue(testimonial.metadata?.name) || testimonial.title
  const role = getMetafieldValue(testimonial.metadata?.role)
  const company = getMetafieldValue(testimonial.metadata?.company)
  const quote = getMetafieldValue(testimonial.metadata?.quote)
  const avatar = testimonial.metadata?.avatar

  return (
    <div className="flex flex-col rounded-2xl border border-gray-100 bg-white p-6 shadow-sm">
      <p className="flex-1 text-gray-700">&ldquo;{quote}&rdquo;</p>
      <div className="mt-6 flex items-center gap-3">
        {avatar && (
          <img
            src={`${avatar.imgix_url}?w=96&h=96&fit=crop&auto=format,compress`}
            alt={name}
            width={48}
            height={48}
            className="h-12 w-12 rounded-full object-cover"
          />
        )}
        <div>
          <p className="text-sm font-semibold text-gray-900">{name}</p>
          {(role || company) && (
            <p className="text-xs text-gray-500">
              {role}
              {role && company ? ', ' : ''}
              {company}
            </p>
          )}
        </div>
      </div>
    </div>
  )
}