/* eslint-disable i18next/no-literal-string */
import { Users, Check } from "lucide-react";
import { COLLABORATION } from "./landing-content";

export function LandingCollaboration() {
  return (
    <section
      id="collaboration"
      className="scroll-mt-20 border-y border-white/5 bg-surface/30"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 py-20 md:px-8 md:py-24 lg:grid-cols-2">
        <div>
          <p className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.16em] text-brand-soft">
            <Users size={14} />
            Built for teams
          </p>
          <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
            Agents your whole team can steer
          </h2>
          <p className="mt-4 max-w-lg font-sans text-lg leading-relaxed text-muted text-pretty">
            Collaboration is a first-class part of the workspace. Share context,
            review agent output together, and hand work off without losing the
            thread.
          </p>

          <ul className="mt-8 flex flex-col gap-5">
            {COLLABORATION.map((point) => (
              <li key={point.title} className="flex gap-3.5">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand/15 text-brand-soft">
                  <Check size={14} />
                </span>
                <div>
                  <h3 className="font-sans font-semibold text-foreground">
                    {point.title}
                  </h3>
                  <p className="mt-1 font-sans text-sm leading-relaxed text-muted">
                    {point.description}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* Stylized collaboration avatars/presence panel — load-bearing mock. */}
        <div className="rounded-2xl border border-white/10 bg-base/70 p-6 shadow-xl">
          <div className="flex items-center justify-between border-b border-white/8 pb-4">
            <span className="font-mono text-xs text-text-dim">
              payments-service · live
            </span>
            <div className="flex -space-x-2">
              {["AR", "MK", "JL"].map((initials, i) => (
                <span
                  key={initials}
                  className="flex h-7 w-7 items-center justify-center rounded-full border border-base font-sans text-[11px] font-semibold text-brand-foreground"
                  style={{
                    backgroundColor:
                      i === 0
                        ? "var(--oh-brand)"
                        : i === 1
                          ? "var(--oh-brand-soft)"
                          : "var(--cool-grey-600)",
                  }}
                >
                  {initials}
                </span>
              ))}
            </div>
          </div>
          <div className="mt-4 space-y-3 font-sans text-sm">
            <PresenceRow
              name="Ana"
              action="assigned the agent to #482"
              tone="brand"
            />
            <PresenceRow
              name="Agent"
              action="pushed 3 commits · tests green"
              tone="success"
            />
            <PresenceRow
              name="Marco"
              action="left a review comment"
              tone="muted"
            />
            <PresenceRow
              name="Jules"
              action="resumed the conversation"
              tone="muted"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

function PresenceRow({
  name,
  action,
  tone,
}: {
  name: string;
  action: string;
  tone: "brand" | "success" | "muted";
}) {
  const dot =
    tone === "brand"
      ? "bg-brand-soft"
      : tone === "success"
        ? "bg-success"
        : "bg-cool-grey-500";
  return (
    <div className="flex items-center gap-3 rounded-lg border border-white/6 bg-surface/50 px-3.5 py-2.5">
      <span className={`h-2 w-2 shrink-0 rounded-full ${dot}`} />
      <span className="font-medium text-foreground">{name}</span>
      <span className="text-muted">{action}</span>
    </div>
  );
}
