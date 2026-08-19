import Link from "next/link";

export default function DesignSwitch({
  current,
}: {
  current: "one" | "two" | "three" | "four" | "five";
}) {
  return (
    <div className="design-switch">
      <Link href="/site-one" className={current === "one" ? "is-active" : ""}>
        Site One
      </Link>
      <Link href="/site-two" className={current === "two" ? "is-active" : ""}>
        Site Two
      </Link>
      <Link href="/site-three" className={current === "three" ? "is-active" : ""}>
        Site Three
      </Link>
      <Link href="/site-four" className={current === "four" ? "is-active" : ""}>
        Site Four
      </Link>
      <Link href="/site-five" className={current === "five" ? "is-active" : ""}>
        Site Five
      </Link>
      <Link href="/" className="design-switch-all">
        All designs
      </Link>
    </div>
  );
}
