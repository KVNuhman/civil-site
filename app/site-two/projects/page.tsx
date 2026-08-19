import Image from "next/image";
import Link from "next/link";

import { getAllProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default function SiteTwoProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="s2-page">
      <section className="s2-page-intro">
        <p className="s2-kicker">PROJECTS</p>
        <h1>Work across buildings, infrastructure and industry.</h1>
      </section>

      <section className="s2-page-list">
        {projects.map((project) => {
          const image = project.cover
            ? getProjectImage(project.id, project.cover)
            : null;

          return (
            <Link
              key={project.id}
              href={`/site-two/projects/${project.slug}`}
              className="s2-page-row"
            >
              <div className="s2-page-thumb">
                {image && (
                  <Image
                    src={image}
                    alt={project.title}
                    fill
                    sizes="280px"
                  />
                )}
              </div>
              <div>
                <span>{project.category}</span>
                <h2>{project.title}</h2>
                <p>
                  {project.location} · {project.status} · {project.year}
                </p>
              </div>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
