import Link from "next/link";
import { SITE } from "@/lib/constants";
import { LeadForm } from "./LeadForm";

type PageHeroProps = {
  title: string;
  subtitle: string;
  sourcePage: string;
  showForm?: boolean;
  brandFirst?: boolean;
};

export function PageHero({
  title,
  subtitle,
  sourcePage,
  showForm = true,
  brandFirst = false,
}: PageHeroProps) {
  return (
    <section className="hero-plane relative overflow-hidden">
      <div className="hero-overlay" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[1.05fr_0.95fr] lg:items-start lg:py-20">
        <div className="reveal-up text-white">
          {brandFirst ? (
            <p className="font-[family-name:var(--font-display)] text-4xl font-semibold tracking-tight sm:text-5xl lg:text-6xl">
              {SITE.name}
            </p>
          ) : (
            <p className="text-sm font-semibold uppercase tracking-[0.16em] text-[var(--sand-soft)]">
              {SITE.name}
            </p>
          )}
          <h1
            className={`mt-4 font-[family-name:var(--font-display)] font-semibold tracking-tight ${
              brandFirst
                ? "text-2xl sm:text-3xl lg:text-4xl"
                : "text-4xl sm:text-5xl lg:text-6xl"
            }`}
          >
            {title}
          </h1>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            {subtitle}
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="#lead-form" className="btn-primary">
              {SITE.cta}
            </Link>
            <Link href="/contact" className="btn-ghost-light">
              Contact us
            </Link>
          </div>
          <p className="mt-6 max-w-lg text-xs leading-relaxed text-white/65">
            Not a brokerage, Realtor, or law firm. Submissions are not binding.
            Any offer depends on property review, title review, and signed
            agreements.
          </p>
        </div>

        {showForm ? <LeadForm sourcePage={sourcePage} compact /> : null}
      </div>
    </section>
  );
}
