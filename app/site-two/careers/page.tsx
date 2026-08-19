import Link from "next/link";

import { getActiveCareers } from "@/lib/data";

export default function SiteTwoCareersPage() {
  const careers = getActiveCareers();

  return (
    <main className="s2-page">
      <section className="s2-page-intro">
        <p className="s2-kicker">CAREERS</p>
        <h1>Build something that lasts.</h1>
        <p>
          Open roles across engineering, delivery and site operations.
        </p>
      </section>

      <section className="s2-jobs">
        {careers.map((career) => (
          <Link
            key={career.id}
            href={`/site-two/careers/${career.id}`}
            className="s2-job"
          >
            <div>
              <h2>{career.title}</h2>
              <p>
                {career.department} · {career.location} · {career.type}
              </p>
            </div>
            <span>View role</span>
          </Link>
        ))}
      </section>
    </main>
  );
}
