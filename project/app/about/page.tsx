import Link from 'next/link'
import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { AboutWhyChoose } from '@/components/about-why-choose'

export const metadata = {
  title: 'About Omkar Electricals | Our Story',
  description: 'Learn about Omkar Electricals, a trusted electrical contractor serving Maharashtra since 2001.',
}

const highlights = [
  {
    title: 'Qualified electricians',
    text: 'Our licensed electrical contractors bring proven technical knowledge and careful workmanship to every job.',
    link: 'Residential services',
    href: '/services/residential-wiring',
  },
  {
    title: 'Reliable advice',
    text: 'We listen, explain your options clearly and help you make confident decisions about your electrical needs.',
    link: 'Contact our team',
    href: '/contact',
  },
  {
    title: 'Commercial solutions',
    text: 'From planned installations to ongoing maintenance, we support businesses and major project teams.',
    link: 'Commercial work',
    href: '/services/commercial-installation',
  },
  {
    title: 'Specialist services',
    text: 'Our team works across electrical installation, inspection, maintenance and infrastructure projects.',
    link: 'View services',
    href: '/services',
  },
  {
    title: 'Responsive support',
    text: 'We coordinate projects with clear communication and a focus on keeping essential systems operating.',
    link: 'Get in touch',
    href: '/contact',
  },
  {
    title: 'Safety focused',
    text: 'We take compliance and safe working practices seriously, from the first site visit to project handover.',
    link: 'Our approach',
    href: '/services/safety-compliance',
  },
]

export default function About() {
  return (
    <>
      <Header />
      <main className="about-page">
        <section className="hero-image-waiting">
          <div className="mx-auto flex max-w-7xl flex-col items-start px-5 py-16 text-white md:px-12 md:py-20">
            <h1 className="max-w-3xl text-4xl !font-medium leading-tight capitalize md:text-[44px]">What we are</h1>
            <p className="mt-6 max-w-5xl text-justify text-base leading-[1.5] text-white/90 md:text-lg">
              Omkar Electricals is a Government-Licensed Electrical Contractor providing reliable and professional electrical solutions across Maharashtra. With over two decades of experience, we specialize in electrical installation, wiring, cable laying, maintenance, testing, commissioning, and turnkey electrical projects for residential, commercial, industrial, institutional, and government sectors. Our experienced team combines technical expertise, quality workmanship, and safety-focused practices to deliver dependable solutions tailored to every project&apos;s requirements.
            </p>
            <Link href="/team" className="corporate-button corporate-button-green meet-team-button mt-8 min-w-52 text-center !font-medium !text-base">Meet our team</Link>
          </div>
        </section>

        <section className="px-5 py-12 md:px-10 md:py-16">
          <div className="mx-auto max-w-7xl">
            <h2 className="section-title-green text-2xl !font-semibold md:text-3xl">A trusted electrical partner since 2001</h2>
            <p className="mt-5 max-w-6xl text-justify text-base leading-[1.5] text-slate-600">
              Founded by Anil Ambekar, Omkar Electricals is a government-licensed electrical contracting company serving clients across Maharashtra. Our experienced workforce delivers residential, commercial, industrial, institutional and government electrical projects with care and consistency.
              <strong className="text-slate-900"> We put our clients first and provide dependable advice at every stage.</strong>
            </p>
          </div>
        </section>

        <section className="px-5 pb-12 md:px-10 md:pb-16" aria-label="Our vision and mission">
          <div className="mx-auto grid max-w-7xl md:grid-cols-2">
            <article className="flex flex-col gap-6 border-b border-slate-200 pb-10 md:border-b-0 md:border-r md:pb-0 md:pr-12">
              <h2 className="section-title-green text-left text-2xl !font-semibold md:text-3xl">Our Vision</h2>
              <div className="flex h-64 items-center justify-center">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-nwjOsAhMt34Qfe9RC6Qp0RQnJU5if5.png"
                  alt="A person planning with notes and gears"
                  className="h-full max-w-full object-contain"
                />
              </div>
              <p className="text-left text-base leading-[1.5] text-slate-600 md:text-justify">
                To be the most respected sustainable design consultancy company for our clients and employees that embark on an everlasting legacy through sustainable design solutions and implementations.
              </p>
            </article>
            <article className="flex flex-col gap-6 pt-10 md:pl-12 md:pt-0">
              <h2 className="section-title-green text-left text-2xl !font-semibold md:text-3xl">Our Mission</h2>
              <div className="flex h-64 items-center justify-center">
                <img
                  src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-KHXpEudikBCHW7GwC6kgYHSvU4EZSR.png"
                  alt="Mission illustration with gears, charts and a target"
                  className="h-full max-w-full object-contain"
                />
              </div>
              <p className="text-left text-base leading-[1.5] text-slate-600 md:text-justify">
                Our consultancy serves clients with high standards of honesty, integrity, competence and objectivity. We work with the end in mind and strong ethics. We discourage any commissions, remuneration, or other benefits from any third party in connection with the recommendations to our clients. Respecting the individual&apos;s space and responsibility for balancing personal and professional life.
              </p>
            </article>
          </div>
        </section>

        <section className="px-5 pb-12 md:px-10 md:pb-16" aria-labelledby="values-heading">
          <div className="mx-auto grid max-w-7xl gap-8 border-t border-slate-200 pt-12 md:grid-cols-2 md:items-center md:gap-12 md:pt-16">
            <div className="flex items-center justify-center">
              <img
                src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-BnfIOl2v6Ha08bYcbFJY9LardkEbcJ.png"
                alt="Two people shaking hands against a yellow circle"
                className="h-auto w-full max-w-lg object-contain"
              />
            </div>
            <div>
              <h2 id="values-heading" className="section-title-green text-left text-2xl !font-semibold md:text-3xl">Values</h2>
              <ul className="mt-6 list-disc pl-5 text-base leading-[1.5] text-slate-600 marker:text-[#8bc34a]">
                <li className="pl-1">Have business dealings conducted with the highest standards of honesty, integrity, competence, and objectivity.</li>
                <li className="mt-4 pl-1">Have high business ethics and discourage any commissions, remuneration, or other benefits from any third party in connection with the recommendations to our client.</li>
                <li className="mt-4 pl-1">Respect the individual&apos;s responsibility for balancing personal and professional life.</li>
                <li className="mt-4 pl-1">Commit to personal growth within a stable, rewarding &amp; friendly working environment.</li>
                <li className="mt-4 pl-1">Seek opportunities to work for worthy causes within our communities.</li>
              </ul>
            </div>
          </div>
        </section>

        <section className="px-5 py-8 md:px-8 md:py-12">
          <div className="mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {highlights.map((item) => (
              <article key={item.title} className="corporate-card flex flex-col p-6">
                <h3 className="section-title-green text-lg !font-semibold leading-6">{item.title}</h3>
                <p className="mt-3 text-sm leading-6 text-slate-600">{item.text}</p>
                <Link href={item.href} className="mt-auto pt-4 font-bold normal-case tracking-wide text-slate-800 underline decoration-[#8bc34a] underline-offset-4">{item.link}</Link>
              </article>
            ))}
          </div>
        </section>

        <AboutWhyChoose />

        <section className="bg-[#333741] px-5 py-16 text-white md:px-10 md:py-20">
          <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[0.8fr_1.2fr] md:items-center">
            <h2 className="section-title-green text-3xl !font-medium">Work with our team</h2>
            <div>
              <p className="max-w-3xl text-sm leading-[1.5] text-slate-200 md:text-base">We coordinate electrical services for homes and businesses across Maharashtra. Tell us about your project and we will help you plan the next step.</p>
              <Link href="/contact" className="corporate-button corporate-button-green about-contact-button mt-6 inline-flex !font-medium !text-base">Get in touch</Link>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  )
}
