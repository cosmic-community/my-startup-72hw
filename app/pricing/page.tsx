import SectionHeading from '@/components/SectionHeading'
import PricingCard from '@/components/PricingCard'
import TestimonialCard from '@/components/TestimonialCard'
import { getPricingTiers, getTestimonials } from '@/lib/cosmic'

export const metadata = {
  title: 'Pricing — My Startup',
}

export default async function PricingPage() {
  const [pricingTiers, testimonials] = await Promise.all([
    getPricingTiers(),
    getTestimonials(),
  ])

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="Pricing"
        title="Simple, transparent pricing"
        subtitle="Choose the plan that fits your needs. No hidden fees."
      />
      {pricingTiers.length > 0 ? (
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {pricingTiers.map((tier) => (
            <PricingCard key={tier.id} tier={tier} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No pricing tiers available yet.</p>
      )}

      {testimonials.length > 0 && (
        <div className="mt-24">
          <SectionHeading eyebrow="Testimonials" title="Trusted by great teams" />
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {testimonials.slice(0, 3).map((testimonial) => (
              <TestimonialCard key={testimonial.id} testimonial={testimonial} />
            ))}
          </div>
        </div>
      )}
    </div>
  )
}