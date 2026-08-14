/* eslint-disable i18next/no-literal-string */
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { BRAND } from "#/config/brand";
import { useAuth } from "#/contexts/auth-context";
import { BrandMark } from "./brand-mark";

export function LandingFooter() {
  const { isAuthenticated } = useAuth();
  const ctaHref = isAuthenticated ? BRAND.appPath : "/signin?mode=signup";

  return (
    <footer className="border-t border-white/5">
      {/* Closing CTA */}
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div
          className="relative overflow-hidden rounded-3xl border border-white/10 px-8 py-14 text-center md:px-16"
          style={{
            background:
              "radial-gradient(80% 130% at 50% 0%, color-mix(in srgb, var(--oh-brand) 30%, transparent) 0%, transparent 65%), var(--oh-surface)",
          }}
        >
          <h2 className="mx-auto max-w-2xl font-sans text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
            Put an engineering agent to work today
          </h2>
          <p className="mx-auto mt-4 max-w-xl font-sans text-lg leading-relaxed text-muted text-pretty">
            Self-hosted, model-agnostic, and ready for your team. No cloud
            lock-in required.
          </p>
          <Link
            to={ctaHref}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-sans text-base font-medium text-brand-foreground shadow-lg shadow-brand/25 transition-transform hover:-translate-y-0.5"
          >
            {isAuthenticated ? "Open workspace" : "Get started free"}
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>

      {/* Footer bar */}
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-white/5 px-5 py-8 md:flex-row md:px-8">
        <div className="flex items-center gap-2.5 text-foreground">
          <BrandMark size={20} className="text-brand" />
          <span className="font-sans font-semibold">{BRAND.name}</span>
          <span className="font-mono text-xs text-text-dim">
            · {BRAND.tagline}
          </span>
        </div>
        <div className="flex items-center gap-6 font-sans text-sm text-muted">
          <a href={BRAND.links.docs} className="hover:text-foreground">
            Docs
          </a>
          <a href={BRAND.links.github} className="hover:text-foreground">
            GitHub
          </a>
          <a href={BRAND.links.contact} className="hover:text-foreground">
            Contact
          </a>
        </div>
      </div>
    </footer>
  );
}
