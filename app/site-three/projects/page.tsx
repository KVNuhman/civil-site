import Image from "next/image";
import Link from "next/link";

import { getAllProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default function SiteThreeProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="s3-page">
      <p className="s3-label">Works</p>
      <h1>Project register</h1>

      <div className="s3-project-list">
        {projects.map((project) => {
          const image = project.cover
            ? getProjectImage(project.id, project.cover)
            : null;

          return (
            <Link
              key={project.id}
              href={`/site-three/projects/${project.slug}`}
              className="s3-project-item"
            >
              <div className="s3-project-thumb">
                {image && (
                  <Image
                    src={image}
                    alt={project.title}
                    fill
                    sizes="220px"
                  />
                )}
              </div>
              <div>
                <span>
                  {project.category} · {project.year}
                </span>
                <h2>{project.title}</h2>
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
