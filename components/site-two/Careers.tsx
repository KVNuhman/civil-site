import Link from "next/link";

export default function SiteTwoCareers() {
  return (
    <section id="careers" className="s2-careers">
      <div>
        <p className="s2-kicker">Careers</p>
        <h2>Come and build with us.</h2>
      </div>
      <div>
        <p>
          We hire engineers, project managers and site staff who like the work
          itself — drawings, coordination, and getting things right on the
          ground.
        </p>
        <Link href="/site-two/careers" className="s2-btn">
          Open roles
        </Link>
      </div>
    </section>
  );
}
