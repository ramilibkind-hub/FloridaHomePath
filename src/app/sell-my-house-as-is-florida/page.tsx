import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sell My House As-Is Florida",
  description:
    "Considering selling your Florida house as-is? Submit your property for review with Florida Home Path. No repair guarantees. Submissions are not binding.",
  alternates: { canonical: "/sell-my-house-as-is-florida" },
};

const pageFaqs = [
  {
    question: "Can I sell my Florida house without making repairs?",
    answer:
      "Many sellers prefer not to renovate first. Whether an as-is path is realistic depends on the property condition, title, and other factors reviewed after you submit details.",
  },
  {
    question: "Do you buy houses in any condition?",
    answer:
      "We review a wide range of situations, but we do not promise to purchase every property or offer a specific price. Each home is evaluated individually.",
  },
  {
    question: "Will someone pressure me to accept an offer?",
    answer:
      "No. Our tone is professional and helpful. Submissions are not binding, and you choose whether to continue after a review.",
  },
];

export default function SellAsIsPage() {
  return (
    <>
      <PageHero
        sourcePage="sell-my-house-as-is-florida"
        title="Sell my house as-is in Florida"
        subtitle="If repairs feel like too much, share the property details and we’ll review whether an as-is conversation makes sense."
      />

      <section className="section-shell">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="section-eyebrow">As-is options</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] sm:text-4xl">
              Sell without taking on a renovation project
            </h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              Roof issues, deferred maintenance, or outdated interiors can make
              listing feel expensive and slow. Florida Home Path helps
              homeowners explore direct options for properties that may not be
              move-in ready. We do not guarantee a sale, a price, or that every
              home will be a fit.
            </p>
            <ul className="mt-6 grid gap-4 sm:grid-cols-3">
              {[
                "Needs cosmetic updates",
                "Major repairs pending",
                "Vacant and aging",
              ].map((item) => (
                <li
                  key={item}
                  className="border-t border-[var(--border)] pt-4 text-sm font-medium text-[var(--ink-soft)]"
                >
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-sm text-[var(--muted)]">
              Related pages:{" "}
              <Link
                href="/sell-my-house-fast-florida"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                sell fast
              </Link>{" "}
              and{" "}
              <Link
                href="/sell-my-inherited-house-florida"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                inherited house
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Faq
        items={pageFaqs}
        title="As-is selling questions"
        intro="What to expect when you ask about selling a Florida house in its current condition."
      />

      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <a href="#lead-form" className="btn-primary">
            {SITE.cta}
          </a>
        </div>
      </section>
    </>
  );
}
