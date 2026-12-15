import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import Link from 'next/link'
import { getPrimaryServices } from '@/lib/services-data'

export const metadata = {
  title: 'All Electrical Services - Omkar Electricals',
  description: 'Explore our comprehensive range of electrical services including residential wiring, commercial installation, industrial work, maintenance, turnkey projects, and safety compliance.',
}

const services = getPrimaryServices()


export default function Services() {
  return (
    <>
      <Header />
      <main>
        <section className="service-detail-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgb(18 19 35 / 78%), rgb(18 19 35 / 36%)), url("/contractor-working.jpeg")' }}>
          <div className="mx-auto flex min-h-[310px] max-w-7xl flex-col items-start justify-center px-5 py-14 text-white md:px-10">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">Omkar Electricals · Maharashtra</p>
            <h1 className="max-w-4xl text-3xl font-medium leading-tight md:text-[40px]">Electrical services built around your needs</h1>
            <p className="mt-4 max-w-3xl text-left text-base leading-7 text-white/90 md:text-lg">Reliable electrical contracting for homes, businesses, industrial facilities and infrastructure projects.</p>
            <Link href="/contact" className="service-green-button mt-6 !text-base !font-medium">Get in touch</Link>
          </div>
        </section>

        <section className="mx-auto max-w-7xl px-5 py-14 md:px-10 md:py-20">
          <div className="grid gap-8 md:grid-cols-[0.8fr_1.2fr] md:gap-12">
            <h2 className="max-w-sm text-xl font-semibold leading-[1.5] text-[#76aa3d]">Electrical expertise from first call to completion</h2>
            <p className="text-justify text-[15px] leading-6 text-slate-600 md:text-base">Choose from our core electrical services below. Each project is supported by the qualified contractors, careful planning and a strong commitment to safe, dependable workmanship.</p>
          </div>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service) => (
              <article key={service.id} className="overflow-hidden border border-slate-200 bg-white">
                <img src={service.image} alt="" className="h-48 w-full object-cover" />
                <div className="p-6">
                  <h3 className="text-lg font-semibold text-[#76aa3d]">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.intro}</p>
                  <Link href={`/services/${service.slug}`} className="mt-5 inline-flex font-semibold text-slate-900 underline decoration-[#8bc34a] underline-offset-4">Explore service</Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="px-5 py-12 md:px-10 md:py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 border-t border-border pt-10 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-foreground">Additional Services</h2>
              <p className="mt-3 max-w-3xl text-base leading-7 text-muted-foreground">Explore specialist safety, cabling and power-distribution solutions alongside our core electrical services.</p>
            </div>
            <Link href="/services/additional-services" className="service-green-button w-fit !text-base !font-medium">View Additional Services</Link>
          </div>
        </section>

        <section className="service-emergency-band px-5 py-12 text-white md:px-10 md:py-14">
          <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-2xl font-semibold md:text-3xl">Ready to discuss your project?</h2>
              <p className="mt-3 max-w-3xl text-white/85">Get practical advice and a tailored quote from our electrical team.</p>
            </div>
            <Link href="/contact" className="service-green-button w-fit !text-base !font-medium">Request a Quote</Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
