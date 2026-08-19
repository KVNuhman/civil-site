import Image from "next/image";
import Link from "next/link";

import { SectionCut } from "@/components/site-two/Sketches";

export default function SiteTwoHero() {
  return (
    <section className="s2-hero">
      <div className="s2-hero-top">
        <p className="s2-kicker">Civil engineering & construction</p>
        <h1>Work that has to stand up, every day.</h1>
        <div className="s2-hero-row">
          <p>
            Grow More designs and builds commercial, residential and
            infrastructure projects — from first setting-out to handover.
          </p>
          <Link href="/site-two/projects" className="s2-btn">
            See the work
          </Link>
        </div>
      </div>

      <div className="s2-hero-frame">
        <Image
          src="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=2000&q=80"
          alt="Structural frame under construction"
          fill
          priority
          sizes="100vw"
        />
      </div>

      <div className="s2-hero-caption">
        <span>Narmada River Crossing · Madhya Pradesh</span>
        <span>Ongoing · 2026</span>
      </div>

      <SectionCut className="s2-cut" />
    </section>
  );
}
