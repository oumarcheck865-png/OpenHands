import React from "react";

/**
 * Front-end authentication scaffold.
 *
 * IMPORTANT: This is a CLIENT-SIDE session gate only. It persists a lightweight
 * "signed-in" marker to localStorage so the landing page and app can react to
 * auth state and route accordingly. It does NOT verify credentials against a
 * server and provides NO security on its own.
 *
 * When a real backend is wired up, replace the bodies of `signIn` / `signUp` /
 * `signOut` with calls to that backend (issuing an httpOnly session cookie or
 * token) and keep this same context surface so consumers don't change.
 */

export interface AuthUser {
  name: string;
  email: string;
}

interface AuthContextValue {
  user: AuthUser | null;
  isAuthenticated: boolean;
  isReady: boolean;
  signIn: (email: string, password: string) => Promise<void>;
  signUp: (name: string, email: string, password: string) => Promise<void>;
  signOut: () => void;
}

const STORAGE_KEY = "northstar-auth-user";

const AuthContext = React.createContext<AuthContextValue | null>(null);

function readStoredUser(): AuthUser | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<AuthUser>;
    if (parsed && typeof parsed.email === "string") {
      return { name: parsed.name ?? parsed.email, email: parsed.email };
    }
  } catch {
    // ignore corrupt / unavailable storage
  }
  return null;
}

function persistUser(user: AuthUser | null): void {
  try {
    if (user) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      window.localStorage.removeItem(STORAGE_KEY);
    }
  } catch {
    // ignore quota / privacy-mode failures
  }
}

/** Minimal client-side validation shared by sign in / sign up. */
function validateCredentials(email: string, password: string): void {
  const trimmed = email.trim();
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
  if (!emailOk) throw new Error("Please enter a valid email address.");
  if (password.length < 8) {
    throw new Error("Password must be at least 8 characters.");
  }
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<AuthUser | null>(null);
  const [isReady, setIsReady] = React.useState(false);

  React.useEffect(() => {
    setUser(readStoredUser());
    setIsReady(true);
  }, []);

  const signIn = React.useCallback(async (email: string, password: string) => {
    validateCredentials(email, password);
    const next: AuthUser = { name: email.split("@")[0], email: email.trim() };
    persistUser(next);
    setUser(next);
  }, []);

  const signUp = React.useCallback(
    async (name: string, email: string, password: string) => {
      validateCredentials(email, password);
      if (!name.trim()) throw new Error("Please enter your name.");
      const next: AuthUser = { name: name.trim(), email: email.trim() };
      persistUser(next);
      setUser(next);
    },
    [],
  );

  const signOut = React.useCallback(() => {
    persistUser(null);
    setUser(null);
  }, []);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      user,
      isAuthenticated: user !== null,
      isReady,
      signIn,
      signUp,
      signOut,
    }),
    [user, isReady, signIn, signUp, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth(): AuthContextValue {
  const ctx = React.useContext(AuthContext);
  if (!ctx) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return ctx;
}
