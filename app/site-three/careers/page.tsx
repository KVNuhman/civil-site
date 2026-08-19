import Link from "next/link";

import { getActiveCareers } from "@/lib/data";

export default function SiteThreeCareersPage() {
  const careers = getActiveCareers();

  return (
    <main className="s3-page">
      <p className="s3-label">Careers</p>
      <h1>Open positions</h1>

      <div className="s3-jobs">
        {careers.map((career) => (
          <Link
            key={career.id}
            href={`/site-three/careers/${career.id}`}
            className="s3-job"
          >
            <div>
              <h2>{career.title}</h2>
              <p>
                {career.department} · {career.location} · {career.type}
              </p>
            </div>
            <span>View →</span>
          </Link>
        ))}
      </div>
    </main>
  );
}
