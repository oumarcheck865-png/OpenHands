/* eslint-disable i18next/no-literal-string */
import { Link } from "react-router";
import { Check } from "lucide-react";
import { cn } from "#/utils/utils";
import { BRAND } from "#/config/brand";
import { useAuth } from "#/contexts/auth-context";
import { TIERS } from "./landing-content";

export function LandingVersions() {
  const { isAuthenticated } = useAuth();
  const ctaHref = isAuthenticated ? BRAND.appPath : "/signin?mode=signup";

  return (
    <section
      id="versions"
      className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20 md:px-8 md:py-24"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-soft">
          Versions
        </p>
        <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
          Start free. Scale when your team does.
        </h2>
        <p className="mt-4 font-sans text-lg leading-relaxed text-muted text-pretty">
          Every version runs on your own infrastructure with your own model.
        </p>
      </div>

      <div className="mt-14 grid items-start gap-6 lg:grid-cols-3">
        {TIERS.map((tier) => (
          <div
            key={tier.name}
            className={cn(
              "flex h-full flex-col rounded-2xl border p-7",
              tier.featured
                ? "border-brand/50 bg-surface/60 shadow-xl shadow-brand/10"
                : "border-white/10 bg-base",
            )}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-sans text-lg font-semibold text-foreground">
                {tier.name}
              </h3>
              {tier.featured ? (
                <span className="rounded-full bg-brand px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-brand-foreground">
                  Popular
                </span>
              ) : null}
            </div>

            <div className="mt-5 flex items-baseline gap-2">
              <span className="font-sans text-4xl font-semibold text-foreground">
                {tier.price}
              </span>
              <span className="font-mono text-xs text-text-dim">
                {tier.cadence}
              </span>
            </div>
            <p className="mt-3 font-sans text-sm leading-relaxed text-muted">
              {tier.description}
            </p>

            <ul className="mt-6 flex flex-col gap-3">
              {tier.features.map((feature) => (
                <li
                  key={feature}
                  className="flex items-start gap-2.5 font-sans text-sm text-text-secondary"
                >
                  <Check
                    size={16}
                    className="mt-0.5 shrink-0 text-brand-soft"
                  />
                  {feature}
                </li>
              ))}
            </ul>

            <Link
              to={tier.name === "Enterprise" ? BRAND.links.contact : ctaHref}
              className={cn(
                "mt-8 inline-flex items-center justify-center rounded-xl px-5 py-3 font-sans text-sm font-medium transition-opacity hover:opacity-90",
                tier.featured
                  ? "bg-brand text-brand-foreground"
                  : "border border-white/12 text-foreground hover:bg-white/5",
              )}
            >
              {tier.cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
