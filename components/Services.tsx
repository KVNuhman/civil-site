const services = [
  {
    number: "01",
    title: "Civil Construction",
    description:
      "Construction and structural works delivered with precision, safety and long-term performance in mind.",
  },
  {
    number: "02",
    title: "Infrastructure",
    description:
      "Infrastructure development connecting people, businesses and communities.",
  },
  {
    number: "03",
    title: "Project Management",
    description:
      "Planning, coordination and execution across every stage of a project.",
  },
];

export default function Services() {
  return (
    <section id="services" className="services-section">
      <div className="section-intro">
        <p className="eyebrow dark">WHAT WE DO</p>

        <h2>
          Our
          <br />
          <em>expertise.</em>
        </h2>
      </div>

      <div className="services-grid">
        {services.map((service) => (
          <article className="service-card" key={service.number}>
            <span className="service-number">{service.number}</span>

            <div className="service-content">
              <h3>{service.title}</h3>

              <p>{service.description}</p>
            </div>

            <span className="service-arrow">↗</span>
          </article>
        ))}
      </div>
    </section>
  );
}
