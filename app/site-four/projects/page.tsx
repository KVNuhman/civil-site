import Image from "next/image";
import Link from "next/link";

import { getAllProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default function SiteFourProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="s4-page">
      <p className="s4-kicker">Projects</p>
      <h1>All work</h1>
      <div className="s4-project-grid s4-project-grid-page">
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
                <p>
                  {project.location} · {project.status}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </main>
  );
}
