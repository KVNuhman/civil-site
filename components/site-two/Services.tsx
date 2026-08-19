const services = [
  {
    no: "01",
    title: "Civil construction",
    text: "Structural works, finishing and site execution for buildings that have to last.",
  },
  {
    no: "02",
    title: "Infrastructure",
    text: "Roads, bridges, utilities and public works planned as one system.",
  },
  {
    no: "03",
    title: "Commercial & residential",
    text: "Offices, mixed-use and housing delivered against live programmes.",
  },
  {
    no: "04",
    title: "Project management",
    text: "Cost, quality and programme from first grid line to final snag.",
  },
];

export default function SiteTwoServices() {
  return (
    <section id="services" className="s2-services">
      <p className="s2-kicker">Services</p>
      <h2>What we take on.</h2>

      <div className="s2-service-list">
        {services.map((service) => (
          <article key={service.no}>
            <span>{service.no}</span>
            <h3>{service.title}</h3>
            <p>{service.text}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
