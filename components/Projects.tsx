import Image from "next/image";
import Link from "next/link";

import { getFeaturedProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default function Projects() {
  const projects = getFeaturedProjects();

  return (
    <section
      id="projects"
      className="projects-section"
    >
      <div className="projects-header">

        <div>
          <p className="eyebrow">
            SELECTED WORK
          </p>

          <h2>
            Projects that
            <br />
            <em>make an impact.</em>
          </h2>
        </div>

        <Link
          href="/projects"
          className="outline-button"
        >
          View all projects
          <span>↗</span>
        </Link>

      </div>

      {projects.length > 0 ? (
        <div className="projects-grid">

          {projects.map((project) => {
            const image = project.cover
              ? getProjectImage(
                  project.id,
                  project.cover
                )
              : null;

            return (
              <Link
                href={`/projects/${project.slug}`}
                className="project-card"
                key={project.id}
              >
                {image && (
                  <Image
                    src={image}
                    alt={project.title}
                    fill
                    className="project-image"
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                )}

                <div className="project-overlay" />

                <div className="project-info">

                  <span>
                    {project.category}
                  </span>

                  <h3>
                    {project.title}
                  </h3>

                  <p>
                    {project.location}
                  </p>

                </div>

                <div className="project-view">
                  ↗
                </div>

              </Link>
            );
          })}

        </div>
      ) : (
        <div className="projects-empty">
          <p>
            No featured projects.
          </p>
        </div>
      )}

    </section>
  );
}
