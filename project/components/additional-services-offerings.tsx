const offerings = [
  {
    title: 'Electrical Cable Laying',
    description: 'Professional cable installation and routing for optimal safety and performance.',
  },
  {
    title: 'Concealed Wiring',
    description: 'Hidden wiring solutions that maintain aesthetic appeal while ensuring safety.',
  },
  {
    title: 'Rewiring and/or upgrading existing facilities',
    description: 'Upgrade and modernize existing electrical systems for safe, reliable, and efficient performance.',
  },
  {
    title: 'Routine maintenance',
    description: 'Regular electrical maintenance to ensure safe, efficient, and uninterrupted operations.',
  },
  {
    title: 'Solar Installation',
    description: 'Renewable energy solutions with professional solar panel installation and setup.',
  },
  {
    title: 'Lighting Design',
    description: 'Comprehensive lighting solutions tailored to your space and requirements.',
  },
  {
    title: 'Emergency services',
    description: 'Immediate electrical assistance for emergencies, ensuring safety and uninterrupted operations.',
  },
  {
    title: 'Top-to-bottom efficiency analysis',
    description: 'Detailed electrical efficiency analysis for reliable and cost-effective operations.',
  },
]

export function AdditionalServicesOfferings() {
  return (
    <section className="bg-secondary px-5 py-14 md:px-10 md:py-20" aria-labelledby="additional-services-offerings-title">
      <div className="mx-auto max-w-7xl font-medium">
        <h2 id="additional-services-offerings-title" className="section-title-green mb-8 text-3xl !font-medium !text-[var(--corporate-green-dark)] md:text-3xl">
          Additional Services We Offer
        </h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {offerings.map((offering) => (
            <article key={offering.title} className="h-full border border-border bg-card p-6">
              <h3 className="mb-3 text-lg font-semibold text-card-foreground">{offering.title}</h3>
              <p className="text-base leading-6 text-muted-foreground">{offering.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
