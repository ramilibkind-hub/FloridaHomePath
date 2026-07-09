import { WHY_SELLERS } from "@/lib/constants";

export function WhySellers() {
  return (
    <section
      className="section-shell section-tint"
      aria-labelledby="why-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <p className="section-eyebrow">Why sellers contact us</p>
          <h2
            id="why-heading"
            className="mt-2 font-[family-name:var(--font-display)] text-3xl text-[var(--ink)] sm:text-4xl"
          >
            Common situations for Florida homeowners
          </h2>
          <p className="mt-3 text-[var(--muted)]">
            Every property and timeline is different. These are some of the
            reasons people reach out.
          </p>
        </div>

        <ul className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_SELLERS.map((item, index) => (
            <li
              key={item.title}
              className="reveal-up border-t border-[var(--border)] pt-5"
              style={{ animationDelay: `${index * 70}ms` }}
            >
              <h3 className="text-lg font-semibold text-[var(--ink)]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {item.description}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
