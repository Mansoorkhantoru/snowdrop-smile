import Link from "next/link";
import { Award, Briefcase, GraduationCap, Mail, Phone, ShieldCheck } from "lucide-react";
import { doctorProfile } from "@/data/snowdrop";

const educationList = [
  "BDS (Bachelor of Dental Surgery) — Margalla Institute of Health Sciences",
  "FCPS-II Training in Oral and Maxillofacial Surgery (OMFS) — College of Physicians and Surgeons Pakistan",
];

const experienceList = [
  "Margalla Institute of Health Sciences / Margalla Dental Hospital, Rawalpindi",
  "de'Montmorency College of Dentistry / Punjab Dental Hospital, Lahore",
  "King Edward Medical University / Mayo Hospital, Lahore",
  "Services Institute of Medical Sciences / Services Hospital, Lahore",
  "Fatima Jinnah Medical University / Sir Ganga Ram Hospital, Lahore",
  "Decod Dental Surgery",
  "Floss and Gloss Dental Clinic",
  "NMRC Dental Clinic",
];

export default function AboutDoctorPage() {
  const whatsappUrl = `https://wa.me/92${doctorProfile.phone.slice(1)}?text=${encodeURIComponent(
    "Assalam-o-Alaikum Dr. Fatima Imran, I would like to book an appointment / get dental guidance."
  )}`;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Top Banner */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-14">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3.5 py-1 text-xs font-semibold text-sky-700">
                <ShieldCheck className="h-4 w-4" />
                <span>{doctorProfile.role}</span>
              </div>

              <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
                {doctorProfile.name}
              </h1>
              <p className="mt-1 text-sm font-semibold uppercase tracking-wide text-sky-700">
                {doctorProfile.credentials.join(" • ")} — {doctorProfile.handle}
              </p>

              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Dedicated to providing high-quality dental care to patients of all ages with a
                passion for creating charismatic smiles and promoting oral health. Combines modern
                clinical techniques with practical at-home oral hygiene guidance.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg bg-sky-700 px-5 py-2.5 text-sm font-medium text-white transition hover:bg-sky-800"
                >
                  Book Appointment on WhatsApp
                </a>
                <Link
                  href="/#flosser"
                  className="rounded-lg border border-slate-300 bg-white px-5 py-2.5 text-sm font-medium text-slate-800 transition hover:bg-slate-100"
                >
                  Explore Water Flosser
                </Link>
              </div>
            </div>

            {/* Quick Summary Card */}
            <div className="w-full max-w-sm rounded-2xl border border-slate-200 bg-slate-50 p-6">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-sky-700 text-lg font-bold text-white">
                  FI
                </div>
                <div>
                  <h2 className="text-base font-bold text-slate-900">{doctorProfile.name}</h2>
                  <p className="text-xs text-slate-500">BDS, FCPS OMFS Training</p>
                </div>
              </div>

              <div className="mt-5 space-y-2.5 border-t border-slate-200 pt-4 text-sm text-slate-700">
                <p className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-sky-700" />
                  <span>Founder / CEO, Snowdrop Smile</span>
                </p>
                <a
                  href={`tel:${doctorProfile.phone}`}
                  className="flex items-center gap-2 hover:text-sky-700"
                >
                  <Phone className="h-4 w-4 text-sky-700" />
                  <span>{doctorProfile.phone}</span>
                </a>
                <a
                  href={`mailto:${doctorProfile.email}`}
                  className="flex items-center gap-2 hover:text-sky-700"
                >
                  <Mail className="h-4 w-4 text-sky-700" />
                  <span className="break-all">{doctorProfile.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Education & Experience */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-2">
        {/* Education */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <GraduationCap className="h-5 w-5 text-sky-700" />
            <h2 className="text-xl font-bold text-slate-900">Education & Training</h2>
          </div>

          <ul className="mt-5 space-y-4">
            {educationList.map((item) => (
              <li
                key={item}
                className="rounded-xl border border-slate-100 bg-slate-50 p-4 text-sm leading-relaxed text-slate-700"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Clinical Experience */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <div className="flex items-center gap-2.5">
            <Briefcase className="h-5 w-5 text-sky-700" />
            <h2 className="text-xl font-bold text-slate-900">Work & Clinical Experience</h2>
          </div>

          <ul className="mt-5 space-y-2.5">
            {experienceList.map((place) => (
              <li
                key={place}
                className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-700"
              >
                <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-sky-600" />
                <span>{place}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}