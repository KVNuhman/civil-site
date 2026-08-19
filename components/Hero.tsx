import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      <Image
        src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5"
        alt="Construction project"
        fill
        priority
        className="hero-image"
        sizes="100vw"
      />

      <div className="hero-overlay" />

      <div className="hero-content">
        <p className="eyebrow">
          CIVIL ENGINEERING · CONSTRUCTION · INFRASTRUCTURE
        </p>

        <h1>
          Building
          <br />
          what comes
          <br />
          <em>next.</em>
        </h1>

        <p className="hero-description">
          We engineer and build spaces, structures and infrastructure
          designed for the people and communities of tomorrow.
        </p>

        <a href="#projects" className="primary-button">
          Explore our work
          <span>↗</span>
        </a>
      </div>

      <div className="hero-bottom">
        <div>
          <strong>25+</strong>
          <span>Years of experience</span>
        </div>

        <div>
          <strong>120+</strong>
          <span>Projects delivered</span>
        </div>

        <div>
          <strong>18</strong>
          <span>Active projects</span>
        </div>
      </div>

      <div className="scroll-indicator">
        <span>Scroll to explore</span>
        <span>↓</span>
      </div>
    </section>
  );
}
