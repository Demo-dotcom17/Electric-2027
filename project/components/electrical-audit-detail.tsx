import Image from 'next/image'
import Link from 'next/link'

const auditScope = [
  {
    title: 'Electrical Installation Inspection',
    description: 'Assessment of wiring, electrical panels, distribution boards, and connected installations.',
  },
  {
    title: 'Safety & Protection Assessment',
    description: 'Inspection of earthing, grounding, circuit breakers, protective devices, and electrical safety measures.',
  },
  {
    title: 'Load & Power Assessment',
    description: 'Evaluation of electrical loads, load distribution, and power utilization to identify potential issues.',
  },
  {
    title: 'Energy Efficiency Assessment',
    description: 'Identification of energy losses, inefficient electrical equipment, and opportunities to optimize consumption.',
  },
  {
    title: 'Electrical Equipment Inspection',
    description: 'Inspection of transformers, cables, switchgear, and other electrical equipment.',
  },
  {
    title: 'Audit Report & Recommendations',
    description: 'Detailed documentation of observations, identified risks, and recommended corrective actions.',
  },
]

const reasons = [
  'Focus on electrical safety and risk identification.',
  'Systematic inspection of electrical installations.',
  'Identification of potential faults and inefficiencies.',
  'Recommendations for improved energy utilization.',
  'Detailed audit findings and corrective suggestions.',
  'Professional approach to electrical assessment.',
]

export function ElectricalAuditDetail() {
  return (
    <>
      <section className="service-detail-hero" style={{ backgroundImage: 'linear-gradient(90deg, rgb(18 19 35 / 82%), rgb(18 19 35 / 40%)), url("https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fXQfv83ae3sflDdXpIhvBQpPRKVRgF.png")' }}>
        <div className="mx-auto flex min-h-[420px] max-w-7xl flex-col items-start justify-center px-5 py-16 text-white md:min-h-[500px] md:px-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.16em] text-white/80">Omkar Electricals · Maharashtra</p>
          <h1 className="max-w-4xl text-balance text-4xl font-semibold leading-tight md:text-[40px]">Electrical Audit Services</h1>
          <p className="mt-4 max-w-3xl text-lg font-medium leading-7 text-white/95">Ensuring Electrical Safety, Efficiency &amp; Reliability</p>
          <p className="mt-4 max-w-3xl text-left text-base leading-[1.5] text-white/90 md:text-lg">We provide comprehensive electrical audit services to assess the safety, performance, and efficiency of electrical installations. Our audits help identify potential electrical hazards, detect system inefficiencies, and recommend corrective measures to improve operational reliability, reduce energy losses, and ensure compliance with applicable electrical standards.</p>
          <Link href="/contact" className="service-green-button mt-7 !text-base !font-medium">Get an Electrical Audit</Link>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-10 md:py-20">
        <div className="relative min-h-64 overflow-hidden rounded-lg md:min-h-[340px]">
          <Image
            src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-fXQfv83ae3sflDdXpIhvBQpPRKVRgF.png"
            alt="Electrical technician in high-visibility safety clothing inspecting an open distribution panel with a tablet"
            fill
            sizes="(max-width: 768px) 100vw, 42vw"
            className="object-cover"
          />
        </div>
        <div className="self-center">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#638b31]">electrical audits</p>
          <h2 className="mt-3 max-w-xl text-balance text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">Comprehensive Electrical Inspection &amp; Assessment</h2>
          <p className="mt-6 text-left text-base leading-[1.5] text-slate-600">Our electrical audit services involve a systematic inspection and evaluation of electrical systems, equipment, and installations. We examine critical electrical components to identify safety risks, operational issues, and opportunities for improved energy efficiency. From commercial buildings to industrial facilities, we help ensure electrical systems operate safely, efficiently, and reliably.</p>
        </div>
      </section>

      <section className="bg-slate-50 px-5 py-14 md:px-10 md:py-20" aria-labelledby="audit-scope-title">
        <div className="mx-auto max-w-7xl">
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#638b31]">Our process</p>
          <h2 id="audit-scope-title" className="mt-3 text-balance text-3xl font-semibold leading-tight text-slate-900 md:text-4xl">What Our Electrical Audit Covers</h2>
          <div className="mt-10 grid gap-x-12 gap-y-0 md:grid-cols-2">
            {auditScope.map((item, index) => (
              <article key={item.title} className="flex gap-5 border-t border-slate-300 py-6">
                <span className="pt-1 font-mono text-sm text-[#638b31]">{String(index + 1).padStart(2, '0')}</span>
                <div>
                  <h3 className="text-lg font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-600 md:text-base">{item.description}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-8 px-5 py-14 md:grid-cols-[0.85fr_1.15fr] md:gap-12 md:px-10 md:py-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.14em] text-[#638b31]">Why Omkar Electricals</p>
          <h2 className="mt-3 max-w-sm text-balance text-3xl font-semibold leading-tight text-slate-900 md:text-[30px]">Why Choose Our Electrical Audit Services?</h2>
        </div>
        <ul className="grid gap-4 sm:grid-cols-2">
          {reasons.map((reason) => (
            <li key={reason} className="border-l-2 border-[#8bc34a] py-1 pl-4 text-base leading-6 text-slate-600">{reason}</li>
          ))}
        </ul>
      </section>

      <section className="bg-[#f5f7f2] px-5 py-14 md:px-10 md:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-[0.85fr_1.15fr] md:gap-12">
          <h2 className="text-balance text-3xl font-semibold leading-tight text-slate-900 md:text-[30px]">Safer Systems. Smarter Energy. Better Performance.</h2>
          <p className="self-center text-base leading-[1.5] text-slate-600">We are committed to helping businesses and property owners maintain safe, efficient, and dependable electrical infrastructure. Through detailed inspections and practical recommendations, we help minimize electrical risks, improve system performance, and support long-term operational reliability.</p>
        </div>
      </section>

      <section className="service-emergency-band px-5 py-14 text-white md:px-10 md:py-16">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <h2 className="text-balance text-2xl font-semibold md:text-4xl">Need a Professional Electrical Audit?</h2>
            <p className="mt-3 max-w-3xl text-base leading-7 text-white/85">Ensure your electrical installations are safe, efficient, and operating reliably. Get in touch with our team to discuss your electrical audit requirements.</p>
          </div>
          <Link href="/contact" className="service-green-button w-fit !text-base !font-medium">Contact Us</Link>
        </div>
      </section>
    </>
  )
}
