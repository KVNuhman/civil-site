import Link from "next/link";
import { notFound } from "next/navigation";

import { getCareerById } from "@/lib/data";
import DesignSwitch from "@/components/DesignSwitch";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function CareerDetailPage({
  params,
}: PageProps) {
  const { id } = await params;

  const career = getCareerById(id);

  if (!career || !career.active) {
    notFound();
  }

  return (
    <main className="career-detail-page">
      <DesignSwitch current="one" />

      {/* HEADER */}

      <section className="career-detail-hero">

        <Link
          href="/careers"
          className="career-back"
        >
          ← Back to careers
        </Link>

        <p className="eyebrow dark">
          {career.department}
        </p>

        <h1>
          {career.title}
        </h1>

        <div className="career-detail-meta">

          <span>
            {career.location}
          </span>

          <span>
            {career.type}
          </span>

        </div>

      </section>

      {/* CONTENT */}

      <section className="career-detail-content">

        <div className="career-detail-description">

          <p className="eyebrow dark">
            ABOUT THE ROLE
          </p>

          <div
            className="career-rich-text"
            dangerouslySetInnerHTML={{
              __html: career.description,
            }}
          />

        </div>

        <aside className="career-apply">

          <p className="eyebrow dark">
            INTERESTED?
          </p>

          <h2>
            Ready to
            <br />
            <em>build?</em>
          </h2>

          <a
            href={`mailto:${career.application_email}?subject=Application - ${encodeURIComponent(
              career.title
            )}`}
            className="admin-publish-button"
          >
            Apply now
            <span>↗</span>
          </a>

        </aside>

      </section>

      {/* RESPONSIBILITIES */}

      <section className="career-detail-section">

        <div className="career-detail-label">

          <span>01</span>

          <p>
            RESPONSIBILITIES
          </p>

        </div>

        <div
          className="career-rich-text"
          dangerouslySetInnerHTML={{
            __html:
              career.responsibilities,
          }}
        />

      </section>

      {/* REQUIREMENTS */}

      <section className="career-detail-section">

        <div className="career-detail-label">

          <span>02</span>

          <p>
            REQUIREMENTS
          </p>

        </div>

        <div
          className="career-rich-text"
          dangerouslySetInnerHTML={{
            __html: career.requirements,
          }}
        />

      </section>

    </main>
  );
}
