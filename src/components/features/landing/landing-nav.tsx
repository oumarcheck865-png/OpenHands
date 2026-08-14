/* eslint-disable i18next/no-literal-string */
import { Link } from "react-router";
import { ArrowRight } from "lucide-react";
import { BRAND } from "#/config/brand";
import { useAuth } from "#/contexts/auth-context";
import { BrandMark } from "./brand-mark";

const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Demo", href: "#demo" },
  { label: "Collaboration", href: "#collaboration" },
  { label: "FAQ", href: "#faq" },
];

export function LandingNav() {
  const { isAuthenticated, user } = useAuth();

  return (
    <header className="sticky top-0 z-50 border-b border-white/5 bg-base/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <Link
          to="/"
          className="flex items-center gap-2.5 text-foreground"
          aria-label={`${BRAND.name} home`}
        >
          <BrandMark size={26} className="text-brand" />
          <span className="font-sans text-lg font-semibold tracking-tight">
            {BRAND.name}
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="font-sans text-sm text-muted transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-2.5">
          {isAuthenticated ? (
            <Link
              to={BRAND.appPath}
              className="inline-flex items-center gap-1.5 rounded-lg bg-brand px-4 py-2 font-sans text-sm font-medium text-brand-foreground transition-opacity hover:opacity-90"
            >
              Open workspace
              <ArrowRight size={15} />
            </Link>
          ) : (
            <>
              <Link
                to="/signin"
                className="hidden rounded-lg px-3.5 py-2 font-sans text-sm text-muted transition-colors hover:text-foreground sm:inline-flex"
              >
                Sign in
              </Link>
              <Link
                to="/signin?mode=signup"
                className="inline-flex items-center gap-1.5 rounded-lg bg-foreground px-4 py-2 font-sans text-sm font-medium text-base transition-opacity hover:opacity-90"
              >
                Get started
              </Link>
            </>
          )}
          {isAuthenticated && user ? (
            <span className="hidden font-mono text-xs text-text-dim sm:inline">
              {user.email}
            </span>
          ) : null}
        </div>
      </nav>
    </header>
  );
}
