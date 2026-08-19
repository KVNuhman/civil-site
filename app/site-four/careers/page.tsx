import Link from "next/link";

import { getActiveCareers } from "@/lib/data";

export default function SiteFourCareersPage() {
  const careers = getActiveCareers();

  return (
    <main className="s4-page">
      <p className="s4-kicker">Careers</p>
      <h1>Open roles</h1>
      <div className="s4-jobs">
        {careers.map((career) => (
          <Link
            key={career.id}
            href={`/site-four/careers/${career.id}`}
            className="s4-job"
          >
            <div>
              <h2>{career.title}</h2>
              <p>
                {career.department} · {career.location} · {career.type}
              </p>
            </div>
            <span>View</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
