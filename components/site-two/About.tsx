export default function SiteTwoAbout() {
  return (
    <section id="about" className="s2-about">
      <div>
        <p className="s2-kicker">About</p>
        <h2>A delivery-led engineering company.</h2>
      </div>

      <div className="s2-about-copy">
        <p>
          We are based in Hyderabad and work across India. The brief is usually
          the same: a structure that is safe, on programme, and still makes
          sense ten years after the site hoarding comes down.
        </p>
        <p>
          That means drawings that can be built, a programme that can be held,
          and a site team that can close the gap between the two.
        </p>

        <ul className="s2-stats">
          <li>
            <strong>25+</strong>
            <span>Years</span>
          </li>
          <li>
            <strong>120+</strong>
            <span>Projects</span>
          </li>
          <li>
            <strong>18</strong>
            <span>Active sites</span>
          </li>
        </ul>
      </div>
    </section>
  );
}
