"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const navItems = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#skills", label: "Skills" },
  { href: "#contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-canvas/85 backdrop-blur-md border-b border-border"
          : "bg-transparent"
      }`}
    >
      <div className="container-x flex items-center justify-between h-16">
        <Link href="/" className="flex items-center gap-2 group">
          <span className="dot-forest" />
          <span className="font-display text-lg font-semibold tracking-tight text-ink-900 group-hover:text-forest-600 transition-colors">
            Mamun
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-9">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm text-ink-700 hover:text-forest-600 link-underline transition-colors"
            >
              {item.label}
            </a>
          ))}
          <a
            href="/Mamun_Resume.pdf"
            download
            className="text-sm text-ink-700 hover:text-forest-600 inline-flex items-center gap-1.5 link-underline transition-colors"
            title="Download resume PDF"
          >
            <span className="text-xs">↓</span>
            <span>Resume</span>
          </a>
          <a
            href="#contact"
            className="ml-2 inline-flex items-center gap-1.5 text-sm font-medium px-5 py-2 bg-forest-600 hover:bg-forest-700 text-white rounded-full transition-all"
          >
            <span>Get in touch</span>
          </a>
        </nav>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          aria-label="Menu"
          className="md:hidden flex flex-col gap-1.5 p-2"
        >
          <span
            className={`block w-5 h-px bg-ink-900 transition-transform ${
              open ? "translate-y-[7px] rotate-45" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-ink-900 transition-opacity ${
              open ? "opacity-0" : ""
            }`}
          />
          <span
            className={`block w-5 h-px bg-ink-900 transition-transform ${
              open ? "-translate-y-[5px] -rotate-45" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile drawer */}
      {open && (
        <nav className="md:hidden border-t border-border bg-canvas/95 backdrop-blur-md">
          <div className="container-x py-6 flex flex-col gap-5">
            {navItems.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="text-base text-ink-700 hover:text-forest-600"
              >
                {item.label}
              </a>
            ))}
            <a
              href="/Mamun_Resume.pdf"
              download
              onClick={() => setOpen(false)}
              className="text-base text-ink-700 hover:text-forest-600 inline-flex items-center gap-2"
            >
              <span>↓</span>
              <span>Resume</span>
            </a>
            <a
              href="#contact"
              onClick={() => setOpen(false)}
              className="text-sm font-medium px-5 py-2.5 bg-forest-600 text-white rounded-full text-center mt-2"
            >
              Get in touch
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
