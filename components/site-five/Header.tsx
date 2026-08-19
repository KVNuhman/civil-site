"use client";

import Link from "next/link";
import { useState } from "react";

export default function SiteFiveHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="s5-header">
      <Link href="/site-five" className="s5-logo">
        Grow More
      </Link>

      <nav className="s5-nav">
        <Link href="/site-five#practice">Practice</Link>
        <Link href="/site-five/projects">Work</Link>
        <Link href="/site-five/careers">Careers</Link>
        <Link href="#contact">Contact</Link>
      </nav>

      <button
        className="s5-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        Menu
      </button>

      {open && (
        <nav className="s5-mobile">
          <Link href="/site-five#practice" onClick={() => setOpen(false)}>
            Practice
          </Link>
          <Link href="/site-five/projects" onClick={() => setOpen(false)}>
            Work
          </Link>
          <Link href="/site-five/careers" onClick={() => setOpen(false)}>
            Careers
          </Link>
          <Link href="#contact" onClick={() => setOpen(false)}>
            Contact
          </Link>
        </nav>
      )}
    </header>
  );
}
