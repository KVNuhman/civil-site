import Link from "next/link";
import { notFound } from "next/navigation";

import { getCareerById } from "@/lib/data";

export default async function SiteTwoCareerPage({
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
    <main className="s2-page">
      <section className="s2-page-intro">
        <Link href="/site-two/careers" className="s2-text-link">
          ← Careers
        </Link>
        <p className="s2-kicker">{career.department}</p>
        <h1>{career.title}</h1>
        <p>
          {career.location} · {career.type}
        </p>
      </section>

      <section className="s2-job-body">
        <div
          className="s2-rich"
          dangerouslySetInnerHTML={{ __html: career.description }}
        />

        <div>
          <h2>Responsibilities</h2>
          <div
            className="s2-rich"
            dangerouslySetInnerHTML={{ __html: career.responsibilities }}
          />
        </div>

        <div>
          <h2>Requirements</h2>
          <div
            className="s2-rich"
            dangerouslySetInnerHTML={{ __html: career.requirements }}
          />
        </div>

        <a
          href={`mailto:${career.application_email}?subject=Application - ${encodeURIComponent(career.title)}`}
          className="s2-apply"
        >
          Apply now
        </a>
      </section>
    </main>
  );
}
