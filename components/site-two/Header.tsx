"use client";

import Link from "next/link";
import { useState } from "react";

export default function SiteTwoHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="s2-header">
      <Link href="/site-two" className="s2-logo">
        Grow More
      </Link>

      <nav className="s2-nav">
        <Link href="/site-two#about">About</Link>
        <Link href="/site-two#services">Services</Link>
        <Link href="/site-two/projects">Projects</Link>
        <Link href="/site-two/careers">Careers</Link>
        <Link href="#contact">Contact</Link>
      </nav>

      <button
        className="s2-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        Menu
      </button>

      {open && (
        <nav className="s2-mobile">
          <Link href="/site-two#about" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link href="/site-two#services" onClick={() => setOpen(false)}>
            Services
          </Link>
          <Link href="/site-two/projects" onClick={() => setOpen(false)}>
            Projects
          </Link>
          <Link href="/site-two/careers" onClick={() => setOpen(false)}>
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
