import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { getProjectBySlug } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default async function SiteThreeProjectPage({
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
    <main className="s3-page">
      <Link href="/site-three/projects" className="s3-link">
        ← Register
      </Link>

      <p className="s3-label">
        {project.category} · {project.year}
      </p>
      <h1>{project.title}</h1>

      {cover && (
        <div className="s3-detail-image">
          <Image
            src={cover}
            alt={project.title}
            fill
            priority
            sizes="100vw"
          />
        </div>
      )}

      <section className="s3-detail-body">
        <p>{project.description}</p>
        <dl className="s3-meta">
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
    </main>
  );
}
