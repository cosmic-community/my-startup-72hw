import Link from 'next/link'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-gray-100 bg-gray-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div>
            <Link href="/" className="flex items-center gap-2 text-lg font-extrabold text-gray-900">
              <span className="text-xl">🚀</span>
              My Startup
            </Link>
            <p className="mt-3 text-sm text-gray-500">
              Building the future, one product at a time.
            </p>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Company</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <li><Link href="/team" className="hover:text-brand-600">Team</Link></li>
              <li><Link href="/case-studies" className="hover:text-brand-600">Case Studies</Link></li>
              <li><Link href="/blog" className="hover:text-brand-600">Blog</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Product</h4>
            <ul className="mt-3 space-y-2 text-sm text-gray-500">
              <li><Link href="/services" className="hover:text-brand-600">Services</Link></li>
              <li><Link href="/pricing" className="hover:text-brand-600">Pricing</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-gray-900">Get Started</h4>
            <p className="mt-3 text-sm text-gray-500">
              Ready to grow? Explore our pricing plans.
            </p>
            <Link
              href="/pricing"
              className="mt-3 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-semibold text-white hover:bg-brand-700"
            >
              View Pricing
            </Link>
          </div>
        </div>
        <div className="mt-10 border-t border-gray-200 pt-6 text-center text-sm text-gray-400">
          © {year} My Startup. All rights reserved.
        </div>
      </div>
    </footer>
  )
}