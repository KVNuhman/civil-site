import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectBySlug } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";
import DesignSwitch from "@/components/DesignSwitch";

export default async function ProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const cover = project.cover
    ? getProjectImage(
        project.id,
        project.cover
      )
    : null;

  return (
    <main className="project-detail-page">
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

      <section className="project-detail-hero">

        {cover && (
          <Image
            src={cover}
            alt={project.title}
            fill
            priority
            className="project-detail-image"
            sizes="100vw"
          />
        )}

        <div className="project-detail-overlay" />

        <div className="project-detail-heading">

          <p className="eyebrow">
            {project.category}
          </p>

          <h1>
            {project.title}
          </h1>

          <p>
            {project.location} ·{" "}
            {project.status} ·{" "}
            {project.year}
          </p>

        </div>

      </section>

      <section className="project-overview">

        <div>

          <p className="eyebrow dark">
            PROJECT OVERVIEW
          </p>

          <h2>
            {project.description}
          </h2>

        </div>

        <div className="project-meta">

          <div>
            <span>Location</span>
            <strong>
              {project.location}
            </strong>
          </div>

          <div>
            <span>Client</span>
            <strong>
              {project.client}
            </strong>
          </div>

          <div>
            <span>Status</span>
            <strong>
              {project.status}
            </strong>
          </div>

          <div>
            <span>Year</span>
            <strong>
              {project.year}
            </strong>
          </div>

        </div>

      </section>

      {project.gallery?.length > 0 && (
        <section className="project-gallery">

          {project.gallery.map(
            (filename, index) => (

              <div
                className={
                  index === 0
                    ? "gallery-image gallery-large"
                    : "gallery-image"
                }
                key={filename}
              >

                <Image
                  src={getProjectImage(
                    project.id,
                    filename
                  )}
                  alt={`${project.title} image ${
                    index + 1
                  }`}
                  fill
                  className="gallery-photo"
                  sizes="(max-width: 900px) 100vw, 50vw"
                />

              </div>

            )
          )}

        </section>
      )}

      <section className="project-back">

        <Link href="/projects">
          ← Back to projects
        </Link>

      </section>

    </main>
  );
}
