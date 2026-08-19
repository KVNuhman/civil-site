import Link from "next/link";
import { notFound } from "next/navigation";

import { getCareerById } from "@/lib/data";

export default async function SiteFourCareerPage({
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
    <main className="s4-page">
      <Link href="/site-four/careers" className="s4-text-link">
        All roles
      </Link>
      <p className="s4-kicker">{career.department}</p>
      <h1>{career.title}</h1>
      <p className="s4-lede">
        {career.location} · {career.type}
      </p>
      <section className="s4-job-body">
        <div
          className="s4-rich"
          dangerouslySetInnerHTML={{ __html: career.description }}
        />
        <h2>Responsibilities</h2>
        <div
          className="s4-rich"
          dangerouslySetInnerHTML={{ __html: career.responsibilities }}
        />
        <h2>Requirements</h2>
        <div
          className="s4-rich"
          dangerouslySetInnerHTML={{ __html: career.requirements }}
        />
        <a
          href={`mailto:${career.application_email}?subject=Application - ${encodeURIComponent(career.title)}`}
          className="s4-btn"
        >
          Apply
        </a>
      </section>
    </main>
  );
}
