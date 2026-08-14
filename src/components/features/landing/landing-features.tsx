/* eslint-disable i18next/no-literal-string */
import { FEATURES } from "./landing-content";

export function LandingFeatures() {
  return (
    <section
      id="features"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8 md:py-24"
    >
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-soft">
          Platform
        </p>
        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
          Everything an engineering agent needs to do real work
        </h2>
        <p className="mt-4 font-sans text-lg leading-relaxed text-muted text-pretty">
          Not a chat wrapper. A full workspace where agents execute, verify, and
          hand back reviewable results.
        </p>
      </div>

      <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-white/8 bg-white/8 sm:grid-cols-2 lg:grid-cols-3">
        {FEATURES.map((feature) => {
          const Icon = feature.icon;
          return (
            <div
              key={feature.title}
              className="group flex flex-col gap-4 bg-base p-7 transition-colors hover:bg-surface/60"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-surface text-brand-soft transition-colors group-hover:border-brand/40">
                  <Icon size={20} />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-text-dim">
                  {feature.tag}
                </span>
              </div>
              <h3 className="font-sans text-lg font-semibold text-foreground">
                {feature.title}
              </h3>
              <p className="font-sans text-sm leading-relaxed text-muted">
                {feature.description}
              </p>
            </div>
          );
        })}
      </div>
    </section>
  );
}
