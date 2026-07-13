// app/case-studies/[slug]/page.tsx
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { getCaseStudy, getMetafieldValue } from '@/lib/cosmic'

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const caseStudy = await getCaseStudy(slug)

  if (!caseStudy) {
    notFound()
  }

  const title = getMetafieldValue(caseStudy.metadata?.title) || caseStudy.title
  const clientName = getMetafieldValue(caseStudy.metadata?.client_name)
  const challenge = getMetafieldValue(caseStudy.metadata?.challenge)
  const solution = getMetafieldValue(caseStudy.metadata?.solution)
  const results = getMetafieldValue(caseStudy.metadata?.results)
  const heroImage = caseStudy.metadata?.hero_image

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <Link
        href="/case-studies"
        className="text-sm font-semibold text-brand-600 hover:text-brand-700"
      >
        ← Back to Case Studies
      </Link>
      <div className="mt-6">
        {clientName && (
          <span className="text-sm font-semibold uppercase tracking-wide text-brand-600">
            {clientName}
          </span>
        )}
        <h1 className="mt-2 text-4xl font-extrabold tracking-tight text-gray-900">{title}</h1>
      </div>
      {heroImage && (
        <img
          src={`${heroImage.imgix_url}?w=1600&h=800&fit=crop&auto=format,compress`}
          alt={title}
          width={800}
          height={400}
          className="mt-8 w-full rounded-2xl object-cover"
        />
      )}
      <div className="mt-10 space-y-10">
        {challenge && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900">The Challenge</h2>
            <div
              className="prose prose-lg mt-3 max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: challenge }}
            />
          </section>
        )}
        {solution && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900">Our Solution</h2>
            <div
              className="prose prose-lg mt-3 max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: solution }}
            />
          </section>
        )}
        {results && (
          <section className="rounded-2xl bg-brand-50 p-8">
            <h2 className="text-2xl font-bold text-gray-900">The Results</h2>
            <div
              className="prose prose-lg mt-3 max-w-none text-gray-700"
              dangerouslySetInnerHTML={{ __html: results }}
            />
          </section>
        )}
      </div>
    </div>
  )
}