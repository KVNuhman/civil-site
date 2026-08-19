"use client";

import Link from "next/link";
import { useState } from "react";

export default function SiteFourHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="s4-header">
      <Link href="/site-four" className="s4-logo">
        GROW MORE
      </Link>

      <nav className="s4-nav">
        <Link href="/site-four#about">About</Link>
        <Link href="/site-four#services">Services</Link>
        <Link href="/site-four/projects">Projects</Link>
        <Link href="/site-four/careers">Careers</Link>
        <Link href="#contact">Contact</Link>
      </nav>

      <button
        className="s4-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        Menu
      </button>

      {open && (
        <nav className="s4-mobile">
          <Link href="/site-four#about" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link href="/site-four#services" onClick={() => setOpen(false)}>
            Services
          </Link>
          <Link href="/site-four/projects" onClick={() => setOpen(false)}>
            Projects
          </Link>
          <Link href="/site-four/careers" onClick={() => setOpen(false)}>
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
