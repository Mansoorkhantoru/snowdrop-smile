import Link from "next/link";
import {  Mail, MessageCircle, Phone } from "lucide-react";
import { doctorProfile } from "@/data/snowdrop";

export default function Footer() {
  const whatsappUrl = `https://wa.me/92${doctorProfile.phone.slice(1)}?text=${encodeURIComponent(
    "Assalam-o-Alaikum Dr. Fatima, I would like to book an appointment / inquire about Snowdrop Smile."
  )}`;

  return (
    <footer className="border-t border-slate-200 bg-white text-slate-700">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-12 sm:grid-cols-2 lg:grid-cols-4">
        {/* Brand & Doctor Info */}
        <div className="lg:col-span-2">
          <Link href="/" className="inline-flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-sky-700 text-sm font-bold text-white">
              SS
            </div>
            <div>
              <span className="block text-base font-bold leading-none text-slate-900">
                Snowdrop Smile
              </span>
              <span className="text-xs font-medium text-sky-700">
                {doctorProfile.name} ({doctorProfile.credentials.join(", ")})
              </span>
            </div>
          </Link>

          <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600">
            {doctorProfile.tagline}. Expert clinical dental care and at-home oral hygiene
            products across Pakistan.
          </p>

          <div className="mt-5 flex items-center gap-3">
            <a
              href="https://www.instagram.com/snowdrop_smile"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-sky-300 hover:text-sky-700"
            >
             insta {/* <Instagram className="h-4 w-4" /> */}
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-slate-600 transition hover:border-emerald-300 hover:text-emerald-600"
            >
              <MessageCircle className="h-4 w-4" />
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
            Quick Links
          </h3>
          <ul className="mt-4 space-y-2.5 text-sm text-slate-600">
            <li>
              <Link href="/" className="transition hover:text-sky-700">
                Home
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-sky-700">
                About Dr. Fatima
              </Link>
            </li>
            <li>
              <Link href="/#flosser" className="transition hover:text-sky-700">
                Portable Water Flosser
              </Link>
            </li>
            <li>
              <Link href="/#awareness" className="transition hover:text-sky-700">
                Dental Awareness
              </Link>
            </li>
          </ul>
        </div>

        {/* Contact & Appointment */}
        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-900">
            Contact & Booking
          </h3>
          <ul className="mt-4 space-y-3 text-sm text-slate-600">
            <li>
              <a
                href={`tel:${doctorProfile.phone}`}
                className="flex items-center gap-2 transition hover:text-sky-700"
              >
                <Phone className="h-4 w-4 shrink-0 text-sky-700" />
                <span>{doctorProfile.phone}</span>
              </a>
            </li>
            <li>
              <a
                href={`mailto:${doctorProfile.email}`}
                className="flex items-center gap-2 transition hover:text-sky-700"
              >
                <Mail className="h-4 w-4 shrink-0 text-sky-700" />
                <span className="break-all">{doctorProfile.email}</span>
              </a>
            </li>
            <li className="pt-1">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-lg bg-sky-700 px-4 py-2 text-xs font-medium text-white transition hover:bg-sky-800"
              >
                Book Appointment
              </a>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Copyright Bar */}
      <div className="border-t border-slate-100 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-6 py-4 text-xs text-slate-500 sm:flex-row">
          <p>© 2026 Snowdrop Smile. All rights reserved.</p>
          <p>{doctorProfile.name} — BDS, FCPS OMFS</p>
        </div>
      </div>
    </footer>
  );
}