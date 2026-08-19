import Image from "next/image";
import Link from "next/link";

import { caseStudies } from "@/lib/case-studies";
import { getAllProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default function SiteFiveProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="s5-page">
      <header className="s5-page-intro">
        <p>Work</p>
        <h1>Projects</h1>
      </header>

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
                <Image src={image} alt={project.title} fill sizes="100vw" />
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
    </main>
  );
}
