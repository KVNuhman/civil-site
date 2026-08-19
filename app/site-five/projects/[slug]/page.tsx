import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";

import { caseStudies } from "@/lib/case-studies";
import { getProjectBySlug } from "@/lib/data";
import { getProjectImage } from "@/lib/projects";

export default async function SiteFiveProjectPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const study = caseStudies[project.slug];
  const cover = project.cover
    ? getProjectImage(project.id, project.cover)
    : null;

  return (
    <main className="s5-case">
      <section className="s5-case-hero">
        {cover && (
          <Image
            src={cover}
            alt={project.title}
            fill
            priority
            sizes="100vw"
          />
        )}
      </section>

      <section className="s5-case-head">
        <h1>{project.title}</h1>
        <ul className="s5-facts">
          <li>
            <span>Location</span>
            {project.location}
          </li>
          <li>
            <span>Year</span>
            {project.year}
          </li>
          <li>
            <span>Type</span>
            {project.category}
          </li>
          {study && (
            <li>
              <span>Area</span>
              {study.area}
            </li>
          )}
          {study && (
            <li>
              <span>Engineering scope</span>
              {study.scope}
            </li>
          )}
        </ul>
      </section>

      <section className="s5-case-body">
        <p>{project.description}</p>
        <p>
          Client: {project.client}. Status: {project.status}.
        </p>
      </section>

      {project.gallery?.length > 0 && (
        <section className="s5-case-gallery">
          {project.gallery.map((filename) => (
            <div key={filename}>
              <Image
                src={getProjectImage(project.id, filename)}
                alt={project.title}
                fill
                sizes="(max-width: 900px) 100vw, 80vw"
              />
            </div>
          ))}
        </section>
      )}

      <Link href="/site-five/projects" className="s5-back">
        All projects
      </Link>
    </main>
  );
}
