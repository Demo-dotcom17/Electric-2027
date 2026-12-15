const reasons = [
  {
    title: 'Expert Team',
    description: 'Highly skilled and 30+ years of experienced electrical professionals.',
  },
  {
    title: 'Quality Assurance',
    description: 'Strict quality control and safety compliance in all projects.',
  },
  {
    title: 'Fast Service',
    description: 'Quick response time and efficient project execution.',
  },
  {
    title: 'Affordable Pricing',
    description: 'Competitive rates without compromising on quality.',
  },
]

export function AboutWhyChoose() {
  return (
    <section className="about-why-choose" aria-labelledby="about-why-choose-title">
      <div className="about-why-choose__container">
        <h2 className="about-why-choose__title" id="about-why-choose-title">
          Why Choose Omkar Electricals?
        </h2>
        <ul className="about-why-choose__grid">
          {reasons.map((reason) => (
            <li className="about-why-choose__item" key={reason.title}>
              <h3 className="about-why-choose__item-title">{reason.title}</h3>
              <p className="about-why-choose__item-description">{reason.description}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
