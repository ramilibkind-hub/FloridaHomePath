import Link from "next/link";
import { COMPLIANCE_NOTE, NAV_LINKS, SITE } from "@/lib/constants";

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--border)] bg-[var(--ink)] text-[var(--sand-soft)]">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <p className="font-[family-name:var(--font-display)] text-2xl text-white">
            {SITE.name}
          </p>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--sand-soft)]/85">
            Helping Florida homeowners explore practical options for selling a
            house. Professional, straightforward, and never a hard sell.
          </p>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
            Explore
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="text-[var(--sand-soft)]/85 transition hover:text-white"
                >
                  {link.label}
                </Link>
              </li>
            ))}
            <li>
              <Link
                href="/privacy"
                className="text-[var(--sand-soft)]/85 transition hover:text-white"
              >
                Privacy Policy
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-sm font-semibold uppercase tracking-wide text-white/80">
            Contact
          </p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a
                href={SITE.phoneHref}
                className="text-[var(--sand-soft)]/85 transition hover:text-white"
              >
                {SITE.phone}
              </a>
            </li>
            <li>
              <a
                href={SITE.emailHref}
                className="text-[var(--sand-soft)]/85 transition hover:text-white"
              >
                {SITE.email}
              </a>
            </li>
            <li className="text-[var(--sand-soft)]/70">Serving homeowners across Florida</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto max-w-6xl space-y-3 px-4 py-6 text-xs leading-relaxed text-[var(--sand-soft)]/65 sm:px-6">
          <p>{COMPLIANCE_NOTE}</p>
          <p>
            © {new Date().getFullYear()} {SITE.name}. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
