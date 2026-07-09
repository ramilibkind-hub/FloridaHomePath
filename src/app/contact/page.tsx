import type { Metadata } from "next";
import { LeadForm } from "@/components/LeadForm";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Florida Home Path to discuss selling your Florida house. Call, email, or submit your property for review. Submissions are not binding.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <section className="hero-plane relative overflow-hidden">
        <div className="hero-overlay" aria-hidden="true" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:py-20">
          <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--sand-soft)]">
            {SITE.name}
          </p>
          <h1 className="mt-4 max-w-2xl font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight text-white sm:text-5xl">
            Contact us
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Have questions or ready to share property details? Reach out by
            phone, email, or the form below.
          </p>
        </div>
      </section>

      <section className="section-shell">
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="section-eyebrow">Get in touch</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)]">
              We’re here to help you explore options
            </h2>
            <p className="mt-3 text-[var(--muted)] leading-relaxed">
              Tell us about the property when you’re ready. Submissions are not
              binding. Any offer depends on property review, title review, and
              signed agreements.
            </p>

            <dl className="mt-8 space-y-5">
              <div className="border-t border-[var(--border)] pt-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Phone
                </dt>
                <dd className="mt-1">
                  <a
                    href={SITE.phoneHref}
                    className="text-lg font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    {SITE.phone}
                  </a>
                </dd>
              </div>
              <div className="border-t border-[var(--border)] pt-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Email
                </dt>
                <dd className="mt-1">
                  <a
                    href={SITE.emailHref}
                    className="text-lg font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    {SITE.email}
                  </a>
                </dd>
              </div>
              <div className="border-t border-[var(--border)] pt-4">
                <dt className="text-xs font-semibold uppercase tracking-wide text-[var(--muted)]">
                  Service area
                </dt>
                <dd className="mt-1 text-lg font-medium text-[var(--ink)]">
                  Florida
                </dd>
              </div>
            </dl>

            <p className="mt-8 text-xs leading-relaxed text-[var(--muted)]">
              Florida Home Path is not a real estate brokerage, Realtor, or law
              firm. We do not guarantee a sale or a specific price.
            </p>
          </div>

          <LeadForm sourcePage="contact" />
        </div>
      </section>
    </>
  );
}
