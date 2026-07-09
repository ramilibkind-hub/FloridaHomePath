import { HOW_IT_WORKS } from "@/lib/constants";

export function HowItWorks() {
  return (
    <section className="section-shell" aria-labelledby="how-heading">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="section-eyebrow">How it works</p>
          <h2
            id="how-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] sm:text-4xl"
          >
            A simple path from inquiry to next step
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            No pressure. Just a clear process so you can decide what makes sense
            for your situation.
          </p>
        </div>

        <ol className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HOW_IT_WORKS.map((item, index) => (
            <li
              key={item.step}
              className="reveal-up relative"
              style={{ animationDelay: `${index * 80}ms` }}
            >
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-soft)] font-[family-name:var(--font-display)] text-lg text-[var(--accent)]">
                {item.step}
              </div>
              <h3 className="text-lg font-semibold text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
