/* eslint-disable i18next/no-literal-string */
import { Link } from "react-router";
import { motion, type Variants } from "framer-motion";
import { ArrowRight, Circle } from "lucide-react";
import { BRAND } from "#/config/brand";
import { useAuth } from "#/contexts/auth-context";
import { METRICS } from "./landing-content";

const container: Variants = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
};

const item: Variants = {
  hidden: { opacity: 0, y: 16 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export function LandingHero() {
  const { isAuthenticated } = useAuth();
  const primaryHref = isAuthenticated ? BRAND.appPath : "/signin?mode=signup";

  return (
    <section className="relative overflow-hidden">
      {/* Signature backdrop: a single soft brand glow + fine grid. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10"
        style={{
          background:
            "radial-gradient(60% 55% at 68% 8%, color-mix(in srgb, var(--oh-brand) 26%, transparent) 0%, transparent 70%)",
        }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(var(--cool-grey-100) 1px, transparent 1px), linear-gradient(90deg, var(--cool-grey-100) 1px, transparent 1px)",
          backgroundSize: "56px 56px",
          maskImage:
            "radial-gradient(circle at 50% 0%, black 0%, transparent 75%)",
        }}
      />

      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[1.05fr_0.95fr]">
        <motion.div variants={container} initial="hidden" animate="show">
          <motion.div variants={item}>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-surface/60 px-3 py-1 font-mono text-xs uppercase tracking-[0.12em] text-text-secondary">
              <Circle size={7} className="fill-brand-soft text-brand-soft" />
              {BRAND.model.name}
            </span>
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-6 font-sans text-5xl font-semibold leading-[1.02] tracking-tight text-foreground text-balance md:text-6xl"
          >
            Ship software with agents you actually control.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl font-sans text-lg leading-relaxed text-muted text-pretty"
          >
            {BRAND.description}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <Link
              to={primaryHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-6 py-3 font-sans text-base font-medium text-brand-foreground shadow-lg shadow-brand/25 transition-transform hover:-translate-y-0.5"
            >
              {isAuthenticated ? "Open workspace" : "Start building"}
              <ArrowRight size={18} />
            </Link>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/12 px-6 py-3 font-sans text-base font-medium text-foreground transition-colors hover:bg-white/5"
            >
              Explore the platform
            </a>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-12 grid max-w-lg grid-cols-2 gap-x-8 gap-y-5 sm:grid-cols-4"
          >
            {METRICS.map((metric) => (
              <div key={metric.label}>
                <dt className="font-sans text-2xl font-semibold text-foreground">
                  {metric.value}
                </dt>
                <dd className="mt-0.5 font-mono text-[11px] uppercase tracking-[0.1em] text-text-dim">
                  {metric.label}
                </dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" as const }}
        >
          <HeroTerminal />
        </motion.div>
      </div>
    </section>
  );
}

/** Signature product visual: a stylized agent run transcript. */
function HeroTerminal() {
  return (
    <div className="overflow-hidden rounded-2xl border border-white/10 bg-surface-deep/80 shadow-2xl backdrop-blur">
      <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-danger/70" />
        <span className="h-3 w-3 rounded-full bg-warning/70" />
        <span className="h-3 w-3 rounded-full bg-success/70" />
        <span className="ml-2 font-mono text-xs text-text-dim">
          {BRAND.model.shortName} · agent session
        </span>
      </div>
      <div className="space-y-3 p-5 font-mono text-[13px] leading-relaxed">
        <p className="text-text-secondary">
          <span className="text-brand-soft">you ›</span> add rate limiting to
          the login route
        </p>
        <p className="text-text-dim">
          <span className="text-success">✓</span> read{" "}
          <span className="text-foreground">auth/login.ts</span>
        </p>
        <p className="text-text-dim">
          <span className="text-success">✓</span> edit{" "}
          <span className="text-foreground">middleware/rate-limit.ts</span>
        </p>
        <div className="rounded-lg border border-white/8 bg-base/60 p-3 text-xs">
          <p className="text-success">+ import {"{ rateLimit }"} from ...</p>
          <p className="text-success">
            + export const limiter = rateLimit(&#123; window: &quot;1m&quot;
            &#125;)
          </p>
          <p className="text-danger/80">- // TODO: protect this endpoint</p>
        </div>
        <p className="text-text-dim">
          <span className="text-success">✓</span> ran{" "}
          <span className="text-foreground">npm test</span> —{" "}
          <span className="text-success">18 passed</span>
        </p>
        <p className="text-text-secondary">
          <span className="text-brand-soft">agent ›</span> opened PR{" "}
          <span className="text-foreground">#482</span> — ready for review.
        </p>
      </div>
    </div>
  );
}
