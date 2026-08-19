import Image from "next/image";
import Link from "next/link";

import { getFeaturedProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

const services = [
  {
    id: "01",
    title: "Civil construction",
    text: "Structural works and site execution for buildings that have to last.",
  },
  {
    id: "02",
    title: "Infrastructure",
    text: "Roads, bridges and utilities planned as one system.",
  },
  {
    id: "03",
    title: "Commercial & residential",
    text: "Offices, mixed-use and housing on live programmes.",
  },
  {
    id: "04",
    title: "Project management",
    text: "Cost, quality and programme from first grid to snag.",
  },
];

export default function SiteThreeHome() {
  const projects = getFeaturedProjects();

  return (
    <main>
      <section className="s3-hero">
        <p className="s3-label">Ref. GM-2026 · Hyderabad</p>
        <h1>
          Structures
          <br />
          <span>that last.</span>
        </h1>
        <p className="s3-lede">
          Grow More is a civil engineering and construction company. We take
          projects from setting-out to handover.
        </p>
        <Link href="/site-three/projects" className="s3-btn">
          Project register
        </Link>
      </section>

      <section className="s3-stats">
        <div>
          <strong>25+</strong>
          <span>Years</span>
        </div>
        <div>
          <strong>120+</strong>
          <span>Projects</span>
        </div>
        <div>
          <strong>18</strong>
          <span>Live sites</span>
        </div>
      </section>

      <section id="about" className="s3-about">
        <div className="s3-about-copy">
          <p className="s3-label">About the practice</p>
          <h2>Drawings that can be built.</h2>
          <p>
            We work across commercial, residential and infrastructure. The
            office produces work the site can follow. The site holds the
            programme.
          </p>
        </div>
        <div className="s3-about-image">
          <Image
            src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1600&q=80"
            alt="Site frame"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </div>
      </section>

      <section id="services" className="s3-services">
        <p className="s3-label">Scope of work</p>
        <h2>What we take on</h2>
        <div className="s3-service-list">
          {services.map((service) => (
            <article key={service.id}>
              <span>{service.id}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="s3-projects">
        <div className="s3-projects-head">
          <div>
            <p className="s3-label">Works</p>
            <h2>Project register</h2>
          </div>
          <Link href="/site-three/projects" className="s3-link">
            Full register →
          </Link>
        </div>

        <div className="s3-table">
          <div className="s3-table-head">
            <span>No.</span>
            <span>Project</span>
            <span>Discipline</span>
            <span>Location</span>
            <span>Status</span>
          </div>
          {projects.map((project, index) => (
            <Link
              key={project.id}
              href={`/site-three/projects/${project.slug}`}
              className="s3-table-row"
            >
              <span>{String(index + 1).padStart(2, "0")}</span>
              <span>{project.title}</span>
              <span>{project.category}</span>
              <span>{project.location}</span>
              <span>{project.status}</span>
            </Link>
          ))}
        </div>
      </section>

      <section id="careers" className="s3-careers">
        <p className="s3-label">Careers</p>
        <h2>Join the site team</h2>
        <p>
          Engineers, managers and people who like drawings, coordination and
          getting it right on the ground.
        </p>
        <Link href="/site-three/careers" className="s3-btn">
          Open positions
        </Link>
      </section>
    </main>
  );
}
