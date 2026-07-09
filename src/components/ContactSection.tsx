import Link from "next/link";
import { SITE } from "@/lib/constants";

export function ContactSection() {
  return (
    <section className="section-shell" aria-labelledby="contact-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="contact-band reveal-up overflow-hidden px-6 py-10 sm:px-10 sm:py-12">
          <div className="grid gap-8 lg:grid-cols-[1.3fr_1fr] lg:items-end">
            <div>
              <p className="section-eyebrow text-[var(--accent-soft)]">Contact</p>
              <h2
                id="contact-heading"
                className="mt-2 font-[family-name:var(--font-display)] text-3xl text-white sm:text-4xl"
              >
                Prefer to talk it through?
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-white/80 sm:text-base">
                Call or email us, or send your property details online. We’ll
                review what you share and follow up if we can help.
              </p>
            </div>
            <div className="space-y-3 text-sm text-white/90">
              <p>
                <span className="block text-xs uppercase tracking-wide text-white/60">
                  Phone
                </span>
                <a href={SITE.phoneHref} className="text-lg text-white hover:underline">
                  {SITE.phone}
                </a>
              </p>
              <p>
                <span className="block text-xs uppercase tracking-wide text-white/60">
                  Email
                </span>
                <a href={SITE.emailHref} className="text-lg text-white hover:underline">
                  {SITE.email}
                </a>
              </p>
              <Link href="/contact" className="btn-secondary mt-2 inline-flex">
                Go to contact page
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
