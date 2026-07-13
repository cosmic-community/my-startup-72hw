import Link from 'next/link'
import { CaseStudy } from '@/types'
import { getMetafieldValue } from '@/lib/cosmic'

export default function CaseStudyCard({ caseStudy }: { caseStudy: CaseStudy }) {
  const title = getMetafieldValue(caseStudy.metadata?.title) || caseStudy.title
  const clientName = getMetafieldValue(caseStudy.metadata?.client_name)
  const challenge = getMetafieldValue(caseStudy.metadata?.challenge)
  const heroImage = caseStudy.metadata?.hero_image

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group flex flex-col overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm transition-shadow hover:shadow-md"
    >
      {heroImage && (
        <img
          src={`${heroImage.imgix_url}?w=800&h=450&fit=crop&auto=format,compress`}
          alt={title}
          width={400}
          height={225}
          className="h-48 w-full object-cover"
        />
      )}
      <div className="flex flex-1 flex-col p-6">
        {clientName && (
          <span className="text-xs font-semibold uppercase tracking-wide text-brand-600">
            {clientName}
          </span>
        )}
        <h3 className="mt-2 text-lg font-semibold text-gray-900 group-hover:text-brand-600">
          {title}
        </h3>
        {challenge && (
          <p className="mt-2 line-clamp-3 flex-1 text-sm text-gray-600">{challenge}</p>
        )}
        <span className="mt-4 text-sm font-semibold text-brand-600">Read case study →</span>
      </div>
    </Link>
  )
}