/* eslint-disable i18next/no-literal-string */
import React from "react";
import {
  Link,
  useNavigate,
  useSearchParams,
  type MetaFunction,
} from "react-router";
import { ArrowRight, Loader2 } from "lucide-react";
import { BRAND } from "#/config/brand";
import { useAuth } from "#/contexts/auth-context";
import { BrandMark } from "#/components/features/landing/brand-mark";

export const meta: MetaFunction = () => [{ title: `Sign in — ${BRAND.name}` }];

export default function SignInRoute() {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { isAuthenticated, isReady, signIn, signUp } = useAuth();

  const isSignup = searchParams.get("mode") === "signup";

  const [name, setName] = React.useState("");
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [error, setError] = React.useState<string | null>(null);
  const [submitting, setSubmitting] = React.useState(false);

  // Already signed in → go straight to the workspace.
  React.useEffect(() => {
    if (isReady && isAuthenticated) {
      navigate(BRAND.appPath, { replace: true });
    }
  }, [isReady, isAuthenticated, navigate]);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (submitting) return;
    setError(null);
    setSubmitting(true);
    try {
      if (isSignup) {
        await signUp(name, email, password);
      } else {
        await signIn(email, password);
      }
      navigate(BRAND.appPath, { replace: true });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong.");
      setSubmitting(false);
    }
  };

  return (
    <div className="flex min-h-screen bg-base text-foreground">
      {/* Brand panel (hidden on small screens) */}
      <aside className="relative hidden w-[42%] flex-col justify-between overflow-hidden border-r border-white/8 p-12 lg:flex">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(70% 60% at 20% 15%, color-mix(in srgb, var(--oh-brand) 30%, transparent) 0%, transparent 70%)",
          }}
        />
        <Link
          to="/"
          className="relative flex items-center gap-2.5"
          aria-label={`${BRAND.name} home`}
        >
          <BrandMark size={26} className="text-brand" />
          <span className="font-sans text-lg font-semibold tracking-tight">
            {BRAND.name}
          </span>
        </Link>

        <div className="relative">
          <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-soft">
            {BRAND.model.name}
          </p>
          <p className="mt-4 max-w-sm font-sans text-2xl font-semibold leading-snug tracking-tight text-foreground text-balance">
            Ship software with agents you actually control.
          </p>
          <p className="mt-4 max-w-sm font-sans text-sm leading-relaxed text-muted">
            {BRAND.model.blurb}
          </p>
        </div>

        <p className="relative font-mono text-xs text-text-dim">
          {BRAND.tagline}
        </p>
      </aside>

      {/* Auth form */}
      <main className="flex flex-1 items-center justify-center px-5 py-12">
        <div className="w-full max-w-sm">
          <Link
            to="/"
            className="mb-8 inline-flex items-center gap-2 text-foreground lg:hidden"
          >
            <BrandMark size={24} className="text-brand" />
            <span className="font-sans text-lg font-semibold">
              {BRAND.name}
            </span>
          </Link>

          <h1 className="font-sans text-2xl font-semibold tracking-tight text-foreground">
            {isSignup ? "Create your account" : "Welcome back"}
          </h1>
          <p className="mt-2 font-sans text-sm text-muted">
            {isSignup
              ? "Start building with your self-hosted engineering agent."
              : "Sign in to open your workspace."}
          </p>

          <form onSubmit={handleSubmit} className="mt-8 flex flex-col gap-4">
            {isSignup ? (
              <Field
                label="Name"
                type="text"
                autoComplete="name"
                value={name}
                onChange={setName}
                placeholder="Ada Lovelace"
              />
            ) : null}
            <Field
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={setEmail}
              placeholder="you@company.com"
            />
            <Field
              label="Password"
              type="password"
              autoComplete={isSignup ? "new-password" : "current-password"}
              value={password}
              onChange={setPassword}
              placeholder="At least 8 characters"
            />

            {error ? (
              <p
                role="alert"
                className="rounded-lg border border-danger/30 bg-danger/10 px-3 py-2 font-sans text-sm text-danger"
              >
                {error}
              </p>
            ) : null}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl bg-brand px-5 py-3 font-sans text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90 disabled:opacity-60"
            >
              {submitting ? (
                <Loader2 size={16} className="animate-spin" />
              ) : (
                <>
                  {isSignup ? "Create account" : "Sign in"}
                  <ArrowRight size={16} />
                </>
              )}
            </button>
          </form>

          <p className="mt-6 font-sans text-sm text-muted">
            {isSignup ? "Already have an account? " : "New here? "}
            <Link
              to={isSignup ? "/signin" : "/signin?mode=signup"}
              className="font-medium text-brand-soft hover:underline"
            >
              {isSignup ? "Sign in" : "Create an account"}
            </Link>
          </p>

          <p className="mt-8 font-mono text-[11px] leading-relaxed text-text-dim">
            Client-side session for now — connect your own auth backend to make
            it production-grade.
          </p>
        </div>
      </main>
    </div>
  );
}

interface FieldProps {
  label: string;
  type: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  autoComplete?: string;
}

function Field({
  label,
  type,
  value,
  onChange,
  placeholder,
  autoComplete,
}: FieldProps) {
  return (
    <label className="flex flex-col gap-1.5">
      <span className="font-sans text-sm font-medium text-text-secondary">
        {label}
      </span>
      <input
        type={type}
        value={value}
        autoComplete={autoComplete}
        placeholder={placeholder}
        onChange={(e) => onChange(e.target.value)}
        required
        className="rounded-xl border border-white/12 bg-surface/60 px-4 py-3 font-sans text-sm text-foreground outline-none transition-colors placeholder:text-text-dim focus:border-brand/60 focus:bg-surface"
      />
    </label>
  );
}
