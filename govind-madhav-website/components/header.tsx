"use client";

import { useEffect, useState } from "react";
import { NavLink } from "./ui";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/cow-protection", label: "Cow Protection" },
  { href: "/elderly-support", label: "Elderly Support" },
  { href: "/#donate", label: "Donate" },
  { href: "/#contact", label: "Contact" },
];

export function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="bg-white border-b border-green-200 sticky top-0 z-50">
      <div className="container-max h-20 flex items-center justify-between gap-4">
        <NavLink href="/" className="flex items-center gap-2">
          <span className="text-lg sm:text-2xl font-bold text-green-900">
            GOVIND MADHAV
          </span>
          <span className="text-lg sm:text-2xl font-bold text-green-700">
            SEWA
          </span>
        </NavLink>

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex gap-8">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  className="text-green-700 hover:text-green-900 font-medium transition-colors text-base"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <button
          type="button"
          className="lg:hidden inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-green-200 text-green-900 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-400"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((value) => !value)}
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            width="24"
            height="24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            {open ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 7h16M4 12h16M4 17h16" />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <nav
          id="mobile-menu"
          aria-label="Mobile"
          className="lg:hidden border-t border-green-200 bg-white"
        >
          <ul className="container-max py-2">
            {links.map((link) => (
              <li key={link.href}>
                <NavLink
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block py-3 text-green-700 hover:text-green-900 font-medium"
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
}
