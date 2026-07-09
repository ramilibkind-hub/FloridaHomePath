import type { Metadata } from "next";
import { SITE } from "@/lib/constants";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Florida Home Path. Learn how we collect and use information from property review submissions.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <section className="section-shell">
      <div className="prose-page mx-auto max-w-3xl px-4 sm:px-6">
        <p className="section-eyebrow">Legal</p>
        <h1 className="mt-2 font-[family-name:var(--font-display)] text-4xl text-[var(--ink)]">
          Privacy Policy
        </h1>
        <p className="mt-4">
          This Privacy Policy describes how {SITE.name} (“we,” “us,” or “our”)
          collects and uses information when you visit our website or submit a
          property review request. This page is a simple MVP policy and can be
          expanded with counsel as the business grows.
        </p>

        <h2>Information we collect</h2>
        <p>When you use our lead form, we may collect:</p>
        <ul>
          <li>Full name</li>
          <li>Phone number and email address</li>
          <li>Property address and city</li>
          <li>Property condition and occupancy details</li>
          <li>Estimated mortgage balance (if provided)</li>
          <li>Reason for selling, timeline, and notes</li>
        </ul>
        <p>
          We may also collect basic technical information such as browser type
          and pages visited through standard web server or analytics tools if
          enabled later.
        </p>

        <h2>How we use information</h2>
        <p>We use submitted information to:</p>
        <ul>
          <li>Review your property inquiry</li>
          <li>Contact you about possible next steps</li>
          <li>Improve our website and internal processes</li>
          <li>Comply with applicable legal obligations</li>
        </ul>
        <p>
          Submissions are not binding and do not create an agreement to buy or
          sell a property.
        </p>

        <h2>How we store information</h2>
        <p>
          For this MVP, form submissions are stored in a local JSON file on the
          application server and may also be logged for operational review. In
          the future, submissions may be sent to an email inbox or a CRM. We
          take reasonable steps to limit access to lead data.
        </p>

        <h2>Sharing of information</h2>
        <p>
          We may share information with service providers who help us operate
          the business—such as title companies, licensed Florida real estate
          agents, attorneys, or technology vendors—only as needed to evaluate or
          process a potential transaction. We do not sell your personal
          information.
        </p>

        <h2>Your choices</h2>
        <p>
          You may contact us at{" "}
          <a href={SITE.emailHref} className="text-[var(--accent)] underline">
            {SITE.email}
          </a>{" "}
          or{" "}
          <a href={SITE.phoneHref} className="text-[var(--accent)] underline">
            {SITE.phone}
          </a>{" "}
          to ask questions about your information or request that we update or
          remove a submission where appropriate.
        </p>

        <h2>Important notices</h2>
        <p>
          {SITE.name} is not a real estate brokerage, Realtor, or law firm. We
          do not guarantee a sale or a specific price. Any offer depends on
          property review, title review, and signed agreements.
        </p>

        <h2>Changes to this policy</h2>
        <p>
          We may update this Privacy Policy from time to time. The updated
          version will be posted on this page with a revised effective date when
          available.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about this policy? Email{" "}
          <a href={SITE.emailHref} className="text-[var(--accent)] underline">
            {SITE.email}
          </a>
          .
        </p>
      </div>
    </section>
  );
}
