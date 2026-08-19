import Image from "next/image";
import Link from "next/link";

import { Reveal, Stat } from "@/components/site-four/Motion";
import { getFeaturedProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

const services = [
  {
    no: "01",
    title: "Civil construction",
    text: "Structural works and site execution for buildings built to last.",
  },
  {
    no: "02",
    title: "Infrastructure",
    text: "Roads, bridges and utilities planned and delivered as one system.",
  },
  {
    no: "03",
    title: "Buildings",
    text: "Commercial, residential and industrial work on live programmes.",
  },
  {
    no: "04",
    title: "Project management",
    text: "Cost, quality and programme from first grid line to handover.",
  },
];

export default function SiteFourHome() {
  const projects = getFeaturedProjects();

  return (
    <main>
      <section className="s4-hero">
        <div className="s4-hero-media">
          <Image
            src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=2200&q=80"
            alt="Construction site"
            fill
            priority
            sizes="100vw"
          />
        </div>
        <div className="s4-hero-panel">
          <p className="s4-kicker">Civil engineering · Construction</p>
          <h1>
            BUILT
            <br />
            TO HOLD.
          </h1>
          <p className="s4-lede">
            Grow More delivers civil, infrastructure and building work from
            setting-out to handover.
          </p>
          <Link href="/site-four/projects" className="s4-btn">
            View projects
          </Link>
        </div>
        <svg className="s4-measure" viewBox="0 0 200 24" aria-hidden="true">
          <path d="M4 18 H196 M4 12 V24 M196 12 V24 M100 14 V24" />
        </svg>
        <span className="s4-coord">17.3850° N · 78.4867° E</span>
      </section>

      <section className="s4-stats">
        <Stat value={25} suffix="+" label="Years" />
        <Stat value={120} suffix="+" label="Projects delivered" />
        <Stat value={18} label="Active sites" />
      </section>

      <section id="about" className="s4-about">
        <Reveal>
          <p className="s4-kicker">About</p>
          <h2>A delivery-led engineering company.</h2>
          <p>
            Based in Hyderabad, we work across India on commercial, residential
            and infrastructure projects. Drawings that can be built. A programme
            that can be held. A site team that closes the gap.
          </p>
        </Reveal>
        <Reveal className="s4-about-media">
          <Image
            src="https://images.unsplash.com/photo-1581092160562-40aa08e78837?auto=format&fit=crop&w=1600&q=80"
            alt="Surveying on site"
            fill
            sizes="(max-width: 900px) 100vw, 50vw"
          />
        </Reveal>
      </section>

      <section id="services" className="s4-services">
        <Reveal>
          <p className="s4-kicker">Services</p>
          <h2>Scope of work</h2>
        </Reveal>
        <div className="s4-service-grid">
          {services.map((service) => (
            <article key={service.no}>
              <span>{service.no}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section id="projects" className="s4-projects">
        <div className="s4-projects-head">
          <div>
            <p className="s4-kicker">Projects</p>
            <h2>Selected work</h2>
          </div>
          <Link href="/site-four/projects" className="s4-text-link">
            All projects
          </Link>
        </div>
        <div className="s4-project-grid">
          {projects.map((project) => {
            const image = project.cover
              ? getProjectImage(project.id, project.cover)
              : null;

            return (
              <Link
                key={project.id}
                href={`/site-four/projects/${project.slug}`}
                className="s4-project"
              >
                <div className="s4-project-media">
                  {image && (
                    <Image
                      src={image}
                      alt={project.title}
                      fill
                      sizes="(max-width: 900px) 100vw, 50vw"
                    />
                  )}
                </div>
                <div className="s4-project-meta">
                  <span>{project.category}</span>
                  <h3>{project.title}</h3>
                  <p>{project.location}</p>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      <section id="careers" className="s4-careers">
        <Reveal>
          <p className="s4-kicker light">Careers</p>
          <h2>Build with us</h2>
          <p>
            Engineers, managers and site staff who like the work itself —
            drawings, coordination, and getting it right on the ground.
          </p>
          <Link href="/site-four/careers" className="s4-btn s4-btn-light">
            Open roles
          </Link>
        </Reveal>
      </section>
    </main>
  );
}
