import Link from "next/link";

import { getActiveCareers } from "@/lib/data";
import DesignSwitch from "@/components/DesignSwitch";

export default function CareersPage() {
  const careers = getActiveCareers();

  return (
    <main className="careers-page">
      <DesignSwitch current="one" />

      {/* HERO */}

      <section className="careers-hero">

        <div className="careers-hero-content">

          <p className="eyebrow dark">
            CAREERS
          </p>

          <h1>
            Build something
            <br />
            <em>that lasts.</em>
          </h1>

          <p className="careers-intro">
            Join a team building places,
            infrastructure and ideas that
            stand the test of time.
          </p>

        </div>

      </section>

      {/* OPEN POSITIONS */}

      <section className="careers-list-section">

        <div className="careers-section-header">

          <div>
            <p className="eyebrow dark">
              OPPORTUNITIES
            </p>

            <h2>
              Open positions.
            </h2>
          </div>

          <span className="career-count">
            {careers.length}{" "}
            {careers.length === 1
              ? "position"
              : "positions"}
          </span>

        </div>

        {careers.length === 0 ? (
          <div className="careers-empty">

            <h3>
              No open positions
              right now.
            </h3>

            <p>
              We don't currently have any
              open positions, but we're
              always interested in hearing
              from talented people.
            </p>

          </div>
        ) : (
          <div className="careers-list">

            {careers.map((career, index) => (
              <Link
                href={`/careers/${career.id}`}
                className="career-row"
                key={career.id}
              >

                <div className="career-number">
                  {String(index + 1).padStart(
                    2,
                    "0"
                  )}
                </div>

                <div className="career-main">

                  <h3>
                    {career.title}
                  </h3>

                  <div className="career-meta">

                    <span>
                      {career.department}
                    </span>

                    <span>
                      {career.location}
                    </span>

                    <span>
                      {career.type}
                    </span>

                  </div>

                </div>

                <div className="career-arrow">
                  ↗
                </div>

              </Link>
            ))}

          </div>
        )}

      </section>

      {/* GENERAL APPLICATION */}

      <section className="careers-contact">

        <div>

          <p className="eyebrow">
            DON'T SEE YOUR ROLE?
          </p>

          <h2>
            We would still
            <br />
            <em>like to hear from you.</em>
          </h2>

        </div>

        <p>
          If you think you could contribute
          to our team, send us your details
          and tell us what you could bring
          to the company.
        </p>

        <a
          href="mailto:careers@growmore.com"
          className="outline-button careers-email"
        >
          Send your CV
          <span>↗</span>
        </a>

      </section>

    </main>
  );
}
