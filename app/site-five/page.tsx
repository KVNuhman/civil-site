import Image from "next/image";
import Link from "next/link";

import { caseStudies } from "@/lib/case-studies";
import { getFeaturedProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default function SiteFiveHome() {
  const projects = getFeaturedProjects();

  return (
    <main>
      <section className="s5-hero">
        <Image
          src="https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=2200&q=80"
          alt="Architectural structure"
          fill
          priority
          sizes="100vw"
        />
        <div className="s5-hero-copy">
          <p>Civil engineering & construction</p>
          <h1>
            Work that
            <br />
            <em>belongs to a place.</em>
          </h1>
        </div>
      </section>

      <section id="practice" className="s5-practice">
        <h2>The practice</h2>
        <div>
          <p>
            Grow More is a civil engineering and construction company based in
            Hyderabad. We work across buildings, infrastructure and industry —
            from first setting-out to handover.
          </p>
          <p>
            The office is small enough to stay close to the drawings. The site
            teams are large enough to hold a live programme.
          </p>
        </div>
      </section>

      <section className="s5-work">
        <div className="s5-work-head">
          <h2>Selected work</h2>
          <Link href="/site-five/projects">All projects</Link>
        </div>

        {projects.map((project, index) => {
          const image = project.cover
            ? getProjectImage(project.id, project.cover)
            : null;
          const study = caseStudies[project.slug];

          return (
            <Link
              key={project.id}
              href={`/site-five/projects/${project.slug}`}
              className={`s5-study ${index % 2 ? "is-offset" : ""}`}
            >
              <div className="s5-study-media">
                {image && (
                  <Image
                    src={image}
                    alt={project.title}
                    fill
                    sizes="100vw"
                  />
                )}
              </div>
              <div className="s5-study-caption">
                <h3>{project.title}</h3>
                <p>
                  {project.location}
                  <span />
                  {project.year}
                  <span />
                  {project.category}
                  {study ? (
                    <>
                      <span />
                      {study.area}
                    </>
                  ) : null}
                </p>
              </div>
            </Link>
          );
        })}
      </section>

      <section className="s5-note">
        <p>
          We are hiring engineers and site staff.
          <Link href="/site-five/careers"> Open roles</Link>
        </p>
      </section>
    </main>
  );
}
