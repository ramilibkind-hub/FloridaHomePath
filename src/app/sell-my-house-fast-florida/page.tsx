import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sell My House Fast Florida",
  description:
    "Explore options to sell your Florida house on a faster timeline. Submit your property for review with Florida Home Path. Not a brokerage. Submissions are not binding.",
  alternates: { canonical: "/sell-my-house-fast-florida" },
};

const pageFaqs = [
  {
    question: "Can you help me sell quickly?",
    answer:
      "Many homeowners want a clearer timeline than a traditional listing. Whether a faster path is possible depends on the property, title, and your goals. We review details first and do not guarantee a sale or closing date.",
  },
  {
    question: "Do I need to list with an agent?",
    answer:
      "Not necessarily. Florida Home Path is not a brokerage. Depending on the transaction, we may work with licensed Florida real estate agents, title companies, and attorneys.",
  },
  {
    question: "Is a fast sale always the best option?",
    answer:
      "Not always. Speed is one factor among several. We’ll discuss options based on what you share so you can choose a next step that fits your situation.",
  },
];

export default function SellFastPage() {
  return (
    <>
      <PageHero
        sourcePage="sell-my-house-fast-florida"
        title="Sell my house fast in Florida"
        subtitle="If timing matters, share your property details and we’ll review whether a more direct path may make sense for you."
      />

      <section className="section-shell">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="section-eyebrow">Faster timelines</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] sm:text-4xl">
              When homeowners want a clearer next step
            </h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              Life doesn’t always wait for a long listing process. Relocation,
              carrying costs, or simply wanting certainty can make a traditional
              sale feel hard to manage. Florida Home Path helps homeowners
              explore direct acquisition options—without pressure and without
              promising a specific price or outcome.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[var(--ink-soft)]">
              <li className="border-l-2 border-[var(--accent)] pl-4">
                Submit basic property details online in a few minutes.
              </li>
              <li className="border-l-2 border-[var(--accent)] pl-4">
                We review what you share and follow up if we can assist.
              </li>
              <li className="border-l-2 border-[var(--accent)] pl-4">
                Any offer depends on property review, title review, and signed
                agreements.
              </li>
            </ul>
            <p className="mt-6 text-sm text-[var(--muted)]">
              Looking at a different situation?{" "}
              <Link
                href="/sell-my-house-as-is-florida"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                Sell as-is
              </Link>{" "}
              or{" "}
              <Link
                href="/sell-my-inherited-house-florida"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                inherited property
              </Link>{" "}
              pages may be a better fit.
            </p>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Faq
        items={pageFaqs}
        title="Questions about selling faster"
        intro="Straightforward answers—no guarantees, no hard sell."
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
