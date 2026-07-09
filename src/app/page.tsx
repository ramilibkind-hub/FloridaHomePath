import type { Metadata } from "next";
import { ContactSection } from "@/components/ContactSection";
import { Faq } from "@/components/Faq";
import { HowItWorks } from "@/components/HowItWorks";
import { PageHero } from "@/components/PageHero";
import { WhySellers } from "@/components/WhySellers";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Need to Sell Your Florida House?",
  description:
    "Florida Home Path helps Florida homeowners explore selling options. Tell us about the property and we’ll review your options. Submissions are not binding.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <PageHero
        brandFirst
        sourcePage="home"
        title="Need to sell your Florida house?"
        subtitle="Tell us about the property and we’ll review your options."
      />
      <HowItWorks />
      <WhySellers />
      <Faq />
      <ContactSection />
      <section className="pb-16">
        <div className="mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-sm text-[var(--muted)]">
            Ready when you are.{" "}
            <a href="#lead-form" className="font-semibold text-[var(--accent)] underline-offset-2 hover:underline">
              {SITE.cta}
            </a>
          </p>
        </div>
      </section>
    </>
  );
}
