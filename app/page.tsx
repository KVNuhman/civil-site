import Image from "next/image";
import Link from "next/link";

export default function DesignChooserPage() {
  return (
    <main className="chooser">
      <div className="chooser-inner">
        <p className="chooser-kicker">GROW MORE · DESIGN PREVIEW</p>

        <h1>
          Choose a
          <br />
          <em>website direction.</em>
        </h1>

        <p className="chooser-lead">
          Five looks for the same civil engineering company. Open a site,
          then use the control in the corner to switch.
        </p>

        <div className="chooser-grid">
          <Link href="/site-one" className="chooser-card">
            <div className="chooser-preview chooser-preview-one">
              <Image
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1400&q=80"
                alt="Site One preview"
                fill
                className="chooser-preview-image"
                sizes="(max-width: 900px) 100vw, 33vw"
              />
              <div className="chooser-preview-overlay one" />
              <span className="chooser-preview-label">Editorial · Dark</span>
            </div>

            <div className="chooser-copy">
              <span>SITE ONE</span>
              <h2>Current design</h2>
              <p>
                Dark, editorial layout with lime accents. Strong headlines
                and full-screen photography.
              </p>
              <strong>
                Open site one
                <span>↗</span>
              </strong>
            </div>
          </Link>

          <Link href="/site-two" className="chooser-card">
            <div className="chooser-preview chooser-preview-two">
              <Image
                src="https://images.unsplash.com/photo-1486325212027-8081e485839e?auto=format&fit=crop&w=1400&q=80"
                alt="Site Two preview"
                fill
                className="chooser-preview-image"
                sizes="(max-width: 900px) 100vw, 33vw"
              />
              <div className="chooser-preview-overlay two" />
              <span className="chooser-preview-label">Light · Studio</span>
            </div>

            <div className="chooser-copy">
              <span>SITE TWO</span>
              <h2>Studio design</h2>
              <p>
                Light layout, larger type, and one quiet engineering
                section-cut under the hero.
              </p>
              <strong>
                Open site two
                <span>↗</span>
              </strong>
            </div>
          </Link>

          <Link href="/site-three" className="chooser-card">
            <div className="chooser-preview chooser-preview-three">
              <Image
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1400&q=80"
                alt="Site Three preview"
                fill
                className="chooser-preview-image"
                sizes="(max-width: 900px) 100vw, 33vw"
              />
              <div className="chooser-preview-overlay three" />
              <span className="chooser-preview-label">Mono · Register</span>
            </div>

            <div className="chooser-copy">
              <span>SITE THREE</span>
              <h2>Monospace design</h2>
              <p>
                Typewritten project register: monospace on paper, stamp-red
                notes, a contractor’s schedule rather than a software UI.
              </p>
              <strong>
                Open site three
                <span>↗</span>
              </strong>
            </div>
          </Link>

          <Link href="/site-four" className="chooser-card">
            <div className="chooser-preview chooser-preview-four">
              <Image
                src="https://images.unsplash.com/photo-1504307651254-35671f543bd9?auto=format&fit=crop&w=1400&q=80"
                alt="Site Four preview"
                fill
                className="chooser-preview-image"
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <div className="chooser-preview-overlay four" />
              <span className="chooser-preview-label">Industrial · Navy</span>
            </div>

            <div className="chooser-copy">
              <span>SITE FOUR</span>
              <h2>Industrial design</h2>
              <p>
                Charcoal and navy, safety orange, large condensed type, and
                construction photography on a sharp geometric grid.
              </p>
              <strong>
                Open site four
                <span>↗</span>
              </strong>
            </div>
          </Link>

          <Link href="/site-five" className="chooser-card">
            <div className="chooser-preview chooser-preview-five">
              <Image
                src="https://images.unsplash.com/photo-1487956382158-bb926046304a?auto=format&fit=crop&w=1400&q=80"
                alt="Site Five preview"
                fill
                className="chooser-preview-image"
                sizes="(max-width: 900px) 100vw, 50vw"
              />
              <div className="chooser-preview-overlay five" />
              <span className="chooser-preview-label">Editorial · Stone</span>
            </div>

            <div className="chooser-copy">
              <span>SITE FIVE</span>
              <h2>Editorial design</h2>
              <p>
                Warm stone, charcoal type, full-bleed photographs, and
                projects written as architectural case studies.
              </p>
              <strong>
                Open site five
                <span>↗</span>
              </strong>
            </div>
          </Link>
        </div>
      </div>
    </main>
  );
}
