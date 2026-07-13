import SectionHeading from '@/components/SectionHeading'
import ServiceCard from '@/components/ServiceCard'
import { getServices } from '@/lib/cosmic'

export const metadata = {
  title: 'Services — My Startup',
}

export default async function ServicesPage() {
  const services = await getServices()

  return (
    <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8">
      <SectionHeading
        eyebrow="What We Do"
        title="Our Services"
        subtitle="Comprehensive solutions tailored to your business needs."
      />
      {services.length > 0 ? (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>
      ) : (
        <p className="mt-12 text-center text-gray-500">No services available yet.</p>
      )}
    </div>
  )
}