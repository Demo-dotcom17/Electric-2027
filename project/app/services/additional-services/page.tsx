import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { getAdditionalServices } from '@/lib/services-data'
import { AdditionalServicesOfferings } from '@/components/additional-services-offerings'
import { BrandCarousel } from '@/components/brand-carousel'

const services = getAdditionalServices()

export const metadata = {
  title: 'Additional Services | Omkar Electricals',
  description: 'Explore additional services from Omkar Electricals, including earthing and lightning protection, fire protection, structured data cabling, LT cable laying, and more.',
}

export default function AdditionalServices() {
  return (
    <>
      <Header />
      <main>
        <section className="service-detail-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgb(18 19 35 / 78%), rgb(18 19 35 / 36%)), url("/electrical-inspection.png")' }}>
          <div className="mx-auto flex min-h-[310px] max-w-7xl flex-col items-start justify-center px-5 py-14 text-white md:px-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">Omkar Electricals · Maharashtra</p>
            <h1 className="max-w-4xl text-3xl font-semibold leading-tight md:text-[40px]">Additional Services</h1>
            <p className="mt-4 max-w-4xl text-left text-base leading-7 text-white/90 md:text-lg">Beyond our primary electrical services, Omkar Electricals offers specialized solutions including earthing and lightning protection systems, comprehensive fire protection services, structured data cabling, and professional LT cable laying. These specialized services ensure complete infrastructure safety and modern connectivity.</p>
            <Link href="/contact" className="service-green-button mt-6 !text-base !font-medium">Get in touch</Link>
          </div>
        </section>

        <AdditionalServicesOfferings />

        <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <h2 className="max-w-sm text-xl font-semibold leading-7 text-[#76aa3d]">Specialist skills for essential systems</h2>
            <p className="text-[15px] leading-6 text-slate-600 md:text-base">Explore additional services delivered by our qualified electrical team. From protective systems to structured connectivity and cable infrastructure, we plan every job around safety, compliance and reliable operation.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.id} className="overflow-hidden border border-slate-200 bg-white">
                <img src={service.image} alt="" className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#76aa3d]">{service.title}</h3>
                  <p className="mt-3 text-base leading-6 text-slate-600">{service.intro}</p>
                  <Link href={`/services/${service.slug}`} className="mt-5 inline-flex font-semibold text-slate-900 underline decoration-[#8bc34a] underline-offset-4">Explore service</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <BrandCarousel />
      </main>
      <Footer />
    </>
  )
}
