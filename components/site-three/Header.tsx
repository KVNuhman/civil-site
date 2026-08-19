"use client";

import Link from "next/link";
import { useState } from "react";

export default function SiteThreeHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="s3-header">
      <Link href="/site-three" className="s3-logo">
        GROW MORE
      </Link>

      <nav className="s3-nav">
        <Link href="/site-three#about">About</Link>
        <Link href="/site-three#services">Services</Link>
        <Link href="/site-three/projects">Register</Link>
        <Link href="/site-three/careers">Careers</Link>
        <Link href="#contact">Contact</Link>
      </nav>

      <button
        className="s3-menu"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        Menu
      </button>

      {open && (
        <nav className="s3-mobile">
          <Link href="/site-three#about" onClick={() => setOpen(false)}>
            About
          </Link>
          <Link href="/site-three#services" onClick={() => setOpen(false)}>
            Services
          </Link>
          <Link href="/site-three/projects" onClick={() => setOpen(false)}>
            Register
          </Link>
          <Link href="/site-three/careers" onClick={() => setOpen(false)}>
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
