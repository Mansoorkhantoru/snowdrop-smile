import Link from "next/link";
import { awarenessTopics, doctorProfile, featuredProducts } from "@/data/snowdrop";

export default function HomePage() {
  const flosser = featuredProducts[0];
  const whatsappUrl = `https://wa.me/92${doctorProfile.phone.slice(1)}?text=${encodeURIComponent(
    "Assalam-o-Alaikum, I would like to inquire about Snowdrop Smile / Portable Water Flosser."
  )}`;

  return (
    <main className="min-h-screen bg-slate-50 text-slate-900">
      {/* Hero Section */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-sky-700">
            {doctorProfile.handle}
          </p>
          <h1 className="mt-2 text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl">
            Snowdrop Smile
          </h1>
          <p className="mt-3 max-w-2xl text-lg text-slate-600">
            {doctorProfile.tagline} — led by{" "}
            <span className="font-semibold text-slate-900">{doctorProfile.name}</span>{" "}
            ({doctorProfile.credentials.join(", ")}).
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-sky-700 px-5 py-3 text-sm font-medium text-white transition hover:bg-sky-800"
            >
              Book / Inquire on WhatsApp
            </a>
            <a
              href={`mailto:${doctorProfile.email}`}
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-medium text-slate-800 transition hover:bg-slate-100"
            >
              Email Clinic
            </a>
          </div>
        </div>
      </section>

      {/* Doctor & Product Highlights */}
      <section className="mx-auto grid max-w-6xl gap-8 px-6 py-14 md:grid-cols-2">
        {/* Doctor Card */}
        <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
          <span className="inline-block rounded-full bg-sky-50 px-3 py-1 text-xs font-medium text-sky-700">
            {doctorProfile.role}
          </span>
          <h2 className="mt-4 text-2xl font-bold text-slate-900">{doctorProfile.name}</h2>
          <p className="mt-1 text-sm font-medium text-slate-500">
            {doctorProfile.credentials.join(" • ")}
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">{doctorProfile.bio}</p>

          <div className="mt-5 border-t border-slate-100 pt-4 text-sm text-slate-700">
            <p>
              <span className="font-semibold">Phone:</span> {doctorProfile.phone}
            </p>
            <p className="mt-1">
              <span className="font-semibold">Email:</span> {doctorProfile.email}
            </p>
          </div>
        </div>

        {/* Product Card */}
        {flosser && (
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                {flosser.availableInPakistan ? "Available in Pakistan" : "Coming Soon"}
              </span>
              <span className="text-xs font-medium text-slate-400">Oral Care</span>
            </div>

            <h2 className="mt-4 text-2xl font-bold text-slate-900">{flosser.name}</h2>
            <p className="mt-1 text-sm text-sky-700 font-medium">{flosser.tagline}</p>

            <ul className="mt-4 space-y-2 text-sm text-slate-600">
              {flosser.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2">
                  <span className="mt-1 h-2 w-2 rounded-full bg-sky-600" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Dental Awareness Grid */}
      <section className="mx-auto max-w-6xl px-6 pb-16">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-bold text-slate-900">Dental Awareness & Guides</h2>
            <p className="mt-1 text-sm text-slate-600">
              Patient education topics and product comparisons.
            </p>
          </div>
          <Link href="/awareness" className="text-sm font-medium text-sky-700 hover:underline">
            View all
          </Link>
        </div>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {awarenessTopics.map((topic) => (
            <article
              key={topic.slug}
              className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-sky-300"
            >
              <span className="text-xs font-semibold uppercase tracking-wide text-sky-700">
                {topic.category}
              </span>
              <h3 className="mt-2 text-lg font-semibold text-slate-900">{topic.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">{topic.summary}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}