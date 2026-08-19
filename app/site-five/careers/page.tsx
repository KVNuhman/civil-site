import Link from "next/link";

import { getActiveCareers } from "@/lib/data";

export default function SiteFiveCareersPage() {
  const careers = getActiveCareers();

  return (
    <main className="s5-page">
      <header className="s5-page-intro">
        <p>Studio</p>
        <h1>Careers</h1>
        <span>
          Engineers, managers and site staff. The work is drawings,
          coordination, and getting it right on the ground.
        </span>
      </header>

      <div className="s5-roles">
        {careers.map((career) => (
          <Link
            key={career.id}
            href={`/site-five/careers/${career.id}`}
            className="s5-role"
          >
            <h2>{career.title}</h2>
            <p>
              {career.department} · {career.location} · {career.type}
            </p>
          </Link>
        ))}
      </div>
    </main>
  );
}
