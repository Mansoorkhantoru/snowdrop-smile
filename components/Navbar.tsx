"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { doctorProfile } from "@/data/snowdrop";

const navLinks = [
  { label: "Home", href: "/" },
  { label: "About Dr.", href: "/about" },
  { label: "Water Flosser", href: "/#flosser" },
  { label: "Awareness", href: "/#awareness" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const whatsappUrl = `https://wa.me/92${doctorProfile.phone.slice(1)}?text=${encodeURIComponent(
    "Assalam-o-Alaikum Dr. Fatima, I would like to book an appointment / ask about Snowdrop Smile."
  )}`;

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Brand */}
        <Link href="/" className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-700 text-sm font-bold text-white">
            SS
          </div>
          <div>
            <span className="block text-base font-bold leading-none text-slate-900">
              Snowdrop Smile
            </span>
            <span className="text-[11px] font-medium text-sky-700">
              {doctorProfile.name}
            </span>
          </div>
        </Link>

        {/* Desktop Links */}
        <nav className="hidden items-center gap-7 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-slate-600 transition hover:text-sky-700"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* CTA + Mobile Menu Toggle */}
        <div className="flex items-center gap-3">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-lg bg-sky-700 px-4 py-2 text-sm font-medium text-white transition hover:bg-sky-800 sm:inline-block"
          >
            Book Appointment
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="rounded-lg border border-slate-200 p-2 text-slate-700 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-6 py-4 md:hidden">
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="text-sm font-medium text-slate-700 hover:text-sky-700"
              >
                {link.label}
              </Link>
            ))}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 rounded-lg bg-sky-700 px-4 py-2.5 text-center text-sm font-medium text-white"
            >
              Book Appointment
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}