/* eslint-disable i18next/no-literal-string */
import { motion } from "framer-motion";
import { Bot, Code2, Eye, GitPullRequestArrow } from "lucide-react";

const STEPS = [
  {
    icon: Bot,
    label: "Chat",
    text: "Describe the product change in natural language.",
  },
  {
    icon: Code2,
    label: "Agent",
    text: "The runtime edits files, runs tools, and validates results.",
  },
  {
    icon: Eye,
    label: "Preview",
    text: "A user-first preview stays visible while tools run in the background.",
  },
  {
    icon: GitPullRequestArrow,
    label: "Ship",
    text: "Review the diff and hand off a clean pull request.",
  },
];

export function LandingDemo() {
  return (
    <section id="demo" className="border-y border-white/5 bg-surface/25">
      <div className="mx-auto max-w-6xl px-5 py-20 md:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.16em] text-brand-soft">
              Demonstration
            </p>
            <h2 className="mt-3 font-sans text-3xl font-semibold tracking-tight text-foreground text-balance md:text-4xl">
              A v0-style workspace without losing OpenHands power
            </h2>
            <p className="mt-4 font-sans text-lg leading-relaxed text-muted text-pretty">
              The redesigned experience keeps chat, progress, and live output in
              front. Developer tools remain one click away for terminal,
              browser, files, planner, logs, and VS Code.
            </p>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {STEPS.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={step.label}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.35, delay: index * 0.06 }}
                  className="rounded-2xl border border-white/10 bg-base/70 p-5 shadow-lg"
                >
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl border border-brand/25 bg-brand/10 text-brand-soft">
                    <Icon size={20} />
                  </span>
                  <h3 className="mt-4 font-sans text-lg font-semibold text-foreground">
                    {step.label}
                  </h3>
                  <p className="mt-2 font-sans text-sm leading-relaxed text-muted">
                    {step.text}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
