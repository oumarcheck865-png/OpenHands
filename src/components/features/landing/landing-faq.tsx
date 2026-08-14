/* eslint-disable i18next/no-literal-string */
const FAQS = [
  {
    question: "Does the redesign remove terminal, browser, files, or planner?",
    answer:
      "No. The default user mode hides advanced panels for focus, while developer mode restores the existing tools and workflows.",
  },
  {
    question: "Can this run without OpenHands Cloud?",
    answer:
      "Yes. Agent Canvas continues to support local and self-hosted backends, model providers, MCP servers, and skills through the existing service layer.",
  },
  {
    question: "How is performance handled for long conversations?",
    answer:
      "The UI direction prioritizes a focused chat surface, isolated preview rail, and future virtualization points without changing backend event streaming.",
  },
  {
    question: "Will teams still be able to inspect agent work?",
    answer:
      "Yes. Developer mode exposes the same audit surfaces: files, diffs, terminal output, browser state, usage, planner, and task progress.",
  },
];

export function LandingFAQ() {
  return (
    <section
      id="faq"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-soft">
          FAQ
        </p>
        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-foreground md:text-4xl">
          Built for a premium UX and a preserved engine
        </h2>
      </div>
      <div className="mt-12 grid gap-4 md:grid-cols-2">
        {FAQS.map((item) => (
          <article
            key={item.question}
            className="rounded-2xl border border-white/10 bg-surface/45 p-6"
          >
            <h3 className="font-sans text-base font-semibold text-foreground">
              {item.question}
            </h3>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              {item.answer}
            </p>
          </article>
        ))}
      </div>
    </section>
  );
}
