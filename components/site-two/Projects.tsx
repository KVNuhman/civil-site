import Image from "next/image";
import Link from "next/link";

import { getFeaturedProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default function SiteTwoProjects() {
  const projects = getFeaturedProjects();

  return (
    <section id="projects" className="s2-projects">
      <div className="s2-projects-head">
        <div>
          <p className="s2-kicker">Projects</p>
          <h2>Selected work.</h2>
        </div>
        <Link href="/site-two/projects" className="s2-text-link">
          All projects
        </Link>
      </div>

      <div className="s2-projects-grid">
        {projects.map((project) => {
          const image = project.cover
            ? getProjectImage(project.id, project.cover)
            : null;

          return (
            <Link
              key={project.id}
              href={`/site-two/projects/${project.slug}`}
              className="s2-project"
            >
              <div className="s2-project-media">
                {image && (
                  <Image
                    src={image}
                    alt={project.title}
                    fill
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />
                )}
              </div>
              <div className="s2-project-meta">
                <h3>{project.title}</h3>
                <p>
                  {project.category} · {project.location}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}
