import type { Metadata } from "next";
import Link from "next/link";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { PageHero } from "@/components/PageHero";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Sell My Inherited House Florida",
  description:
    "Inherited a house in Florida? Explore practical selling options with Florida Home Path. We are not a brokerage or law firm. Submissions are not binding.",
  alternates: { canonical: "/sell-my-inherited-house-florida" },
};

const pageFaqs = [
  {
    question: "Can I sell an inherited house in Florida?",
    answer:
      "Often yes, but the right path depends on title, probate status, co-heirs, and the condition of the property. We are not a law firm and do not provide legal advice. We can review the property details you share and discuss possible next steps.",
  },
  {
    question: "Do I need to repair the home first?",
    answer:
      "Not always. Some heirs prefer to explore as-is options rather than manage repairs. Whether that makes sense depends on a full property review.",
  },
  {
    question: "What if multiple family members are involved?",
    answer:
      "Inherited homes often involve more than one decision-maker. Share what you can in the form notes, and we’ll discuss how to proceed if a review moves forward.",
  },
];

export default function InheritedHousePage() {
  return (
    <>
      <PageHero
        sourcePage="sell-my-inherited-house-florida"
        title="Sell my inherited house in Florida"
        subtitle="Settling an inherited property can feel overwhelming. Tell us about the home and we’ll review practical options with care."
      />

      <section className="section-shell">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-3xl">
            <p className="section-eyebrow">Inherited property</p>
            <h2 className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] sm:text-4xl">
              A calmer way to explore your options
            </h2>
            <p className="mt-4 text-[var(--muted)] leading-relaxed">
              An inherited house can bring unexpected costs, family decisions,
              and paperwork. Florida Home Path helps homeowners and heirs
              explore direct sale options in a professional, respectful way. We
              are not a brokerage, Realtor, or law firm—and we never guarantee a
              sale or specific price.
            </p>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              <div className="border-t border-[var(--border)] pt-4">
                <h3 className="font-semibold text-[var(--ink)]">
                  Out-of-area heirs
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  Managing a Florida property from another state is difficult.
                  A clear review can help you decide what to do next.
                </p>
              </div>
              <div className="border-t border-[var(--border)] pt-4">
                <h3 className="font-semibold text-[var(--ink)]">
                  Homes that need work
                </h3>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  If repairs feel like too much, ask about as-is possibilities
                  as part of the conversation.
                </p>
              </div>
            </div>
            <p className="mt-6 text-sm text-[var(--muted)]">
              Also see{" "}
              <Link
                href="/sell-my-house-as-is-florida"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                sell my house as-is
              </Link>{" "}
              or{" "}
              <Link
                href="/sell-my-house-fast-florida"
                className="font-semibold text-[var(--accent)] hover:underline"
              >
                sell my house fast
              </Link>
              .
            </p>
          </div>
        </div>
      </section>

      <HowItWorks />
      <Faq
        items={pageFaqs}
        title="Inherited home questions"
        intro="Helpful context as you consider next steps for an inherited Florida property."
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
