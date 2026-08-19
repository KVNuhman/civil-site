import Link from "next/link";
import { notFound } from "next/navigation";

import { getCareerById } from "@/lib/data";

export default async function SiteFiveCareerPage({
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
    <main className="s5-page">
      <Link href="/site-five/careers" className="s5-back">
        All roles
      </Link>
      <header className="s5-page-intro">
        <p>{career.department}</p>
        <h1>{career.title}</h1>
        <span>
          {career.location} · {career.type}
        </span>
      </header>
      <section className="s5-role-body">
        <div
          className="s5-rich"
          dangerouslySetInnerHTML={{ __html: career.description }}
        />
        <h2>Responsibilities</h2>
        <div
          className="s5-rich"
          dangerouslySetInnerHTML={{ __html: career.responsibilities }}
        />
        <h2>Requirements</h2>
        <div
          className="s5-rich"
          dangerouslySetInnerHTML={{ __html: career.requirements }}
        />
        <a
          href={`mailto:${career.application_email}?subject=Application - ${encodeURIComponent(career.title)}`}
        >
          Apply
        </a>
      </section>
    </main>
  );
}
