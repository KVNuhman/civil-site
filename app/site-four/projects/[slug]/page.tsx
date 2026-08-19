import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectBySlug } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default async function SiteFourProjectPage({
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
    ? getProjectImage(project.id, project.cover)
    : null;

  return (
    <main className="s4-page">
      <div className="s4-detail-hero">
        {cover && (
          <Image
            src={cover}
            alt={project.title}
            fill
            priority
            sizes="100vw"
          />
        )}
        <div className="s4-detail-heading">
          <p>{project.category}</p>
          <h1>{project.title}</h1>
        </div>
      </div>

      <section className="s4-detail-body">
        <p className="s4-detail-lead">{project.description}</p>
        <dl className="s4-meta">
          <div>
            <dt>Location</dt>
            <dd>{project.location}</dd>
          </div>
          <div>
            <dt>Client</dt>
            <dd>{project.client}</dd>
          </div>
          <div>
            <dt>Status</dt>
            <dd>{project.status}</dd>
          </div>
          <div>
            <dt>Year</dt>
            <dd>{project.year}</dd>
          </div>
        </dl>
      </section>

      {project.gallery?.length > 0 && (
        <section className="s4-gallery">
          {project.gallery.map((filename) => (
            <div key={filename} className="s4-gallery-item">
              <Image
                src={getProjectImage(project.id, filename)}
                alt={project.title}
                fill
                sizes="(max-width: 900px) 100vw, 50vw"
              />
            </div>
          ))}
        </section>
      )}

      <Link href="/site-four/projects" className="s4-text-link s4-back">
        All projects
      </Link>
    </main>
  );
}
