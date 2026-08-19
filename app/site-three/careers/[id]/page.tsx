import Link from "next/link";
import { notFound } from "next/navigation";

import { getCareerById } from "@/lib/data";

export default async function SiteThreeCareerPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const career = getCareerById(id);

  if (!career || !career.active) {
    notFound();
  }

  return (
    <main className="s3-page">
      <Link href="/site-three/careers" className="s3-link">
        ← Positions
      </Link>

      <p className="s3-label">{career.department}</p>
      <h1>{career.title}</h1>
      <p className="s3-lede">
        {career.location} · {career.type}
      </p>

      <section className="s3-job-body">
        <div
          className="s3-rich"
          dangerouslySetInnerHTML={{ __html: career.description }}
        />
        <h2>Responsibilities</h2>
        <div
          className="s3-rich"
          dangerouslySetInnerHTML={{ __html: career.responsibilities }}
        />
        <h2>Requirements</h2>
        <div
          className="s3-rich"
          dangerouslySetInnerHTML={{ __html: career.requirements }}
        />
        <a
          href={`mailto:${career.application_email}?subject=Application - ${encodeURIComponent(career.title)}`}
          className="s3-btn"
        >
          Apply
        </a>
      </section>
    </main>
  );
}
