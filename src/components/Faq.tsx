import { FAQS } from "@/lib/constants";

type FaqItem = {
  question: string;
  answer: string;
};

type FaqProps = {
  items?: readonly FaqItem[];
  title?: string;
  intro?: string;
};

export function Faq({
  items = FAQS,
  title = "Frequently asked questions",
  intro = "Clear answers about how we work and what submitting a form means.",
}: FaqProps) {
  return (
    <section className="section-shell" aria-labelledby="faq-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="section-eyebrow">FAQ</p>
          <h2
            id="faq-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] sm:text-4xl"
          >
            {title}
          </h2>
          <p className="mt-3 text-[var(--muted)]">{intro}</p>
        </div>

        <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {items.map((item) => (
            <details key={item.question} className="group py-5">
              <summary className="cursor-pointer list-none font-medium text-[var(--ink)] marker:content-none [&::-webkit-details-marker]:hidden">
                <span className="flex items-start justify-between gap-4">
                  <span>{item.question}</span>
                  <span className="mt-0.5 text-[var(--accent)] transition group-open:rotate-45">
                    +
                  </span>
                </span>
              </summary>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[var(--muted)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
