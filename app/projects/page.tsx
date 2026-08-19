import Image from "next/image";
import Link from "next/link";

import { getAllProjects } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";
import DesignSwitch from "@/components/DesignSwitch";

export default function ProjectsPage() {
  const projects = getAllProjects();

  return (
    <main className="projects-page">
      <DesignSwitch current="one" />

      <header className="projects-page-nav">

        <Link href="/site-one" className="logo">
          GROW<span>.</span>
        </Link>

        <nav>
          <Link href="/site-one">Home</Link>
          <Link href="/site-one#about">About</Link>
          <Link href="/site-one#services">Services</Link>
          <Link href="/projects">Projects</Link>
          <Link href="/site-one#contact">Contact</Link>
        </nav>

      </header>

      <section className="projects-page-header">

        <p className="eyebrow">
          OUR WORK
        </p>

        <h1>
          Projects
          <br />
          <em>that matter.</em>
        </h1>

        <p>
          Explore our work across construction,
          infrastructure, commercial and residential
          development.
        </p>

      </section>

      <section className="all-projects">

        {projects.map((project) => {

          const image = project.cover
            ? getProjectImage(
                project.id,
                project.cover
              )
            : null;

          return (
            <Link
              key={project.id}
              href={`/projects/${project.slug}`}
              className="project-card"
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
                  {project.location} ·{" "}
                  {project.status}
                </p>

              </div>

              <div className="project-view">
                ↗
              </div>

            </Link>
          );
        })}

      </section>

    </main>
  );
}
