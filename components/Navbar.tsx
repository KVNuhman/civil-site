"use client";

import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">

      <Link href="/site-one" className="logo">
        GROW<span>.</span>
      </Link>

      <nav className="desktop-nav">

        <Link href="/site-one#about">
          About
        </Link>

        <Link href="/site-one#services">
          Services
        </Link>

        <Link href="/projects">
          Projects
        </Link>

        <Link href="/careers">
          Careers
        </Link>

        <Link
          href="/site-one#contact"
          className="nav-contact"
        >
          Contact
        </Link>

      </nav>

      <button
        className="mobile-menu-button"
        onClick={() => setOpen(!open)}
        aria-label="Toggle menu"
      >
        <span />
        <span />
      </button>

      {open && (
        <nav className="mobile-nav">

          <Link
            href="/site-one#about"
            onClick={() => setOpen(false)}
          >
            About
          </Link>

          <Link
            href="/site-one#services"
            onClick={() => setOpen(false)}
          >
            Services
          </Link>

          <Link
            href="/projects"
            onClick={() => setOpen(false)}
          >
            Projects
          </Link>

          <Link
            href="/careers"
            onClick={() => setOpen(false)}
          >
            Careers
          </Link>

          <Link
            href="/site-one#contact"
            onClick={() => setOpen(false)}
          >
            Contact
          </Link>

        </nav>
      )}

    </header>
  );
}
