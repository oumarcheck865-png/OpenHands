import {
  Boxes,
  GitPullRequestArrow,
  Terminal,
  ShieldCheck,
  Workflow,
  Puzzle,
  type LucideIcon,
} from "lucide-react";

export interface FeatureItem {
  icon: LucideIcon;
  title: string;
  description: string;
  tag: string;
}

/** Core capabilities shown in the features grid. */
export const FEATURES: FeatureItem[] = [
  {
    icon: Terminal,
    tag: "AGENT",
    title: "Real terminal, real edits",
    description:
      "Agents run commands, edit files, and read the results in a live sandbox — not a chat that guesses.",
  },
  {
    icon: GitPullRequestArrow,
    tag: "GIT",
    title: "Ships pull requests",
    description:
      "Point it at a repo and branch. It plans, implements, and opens a reviewable PR you stay in control of.",
  },
  {
    icon: Workflow,
    tag: "AUTOMATE",
    title: "Durable automations",
    description:
      "Schedule recurring jobs and multi-step workflows that survive restarts and pick up where they left off.",
  },
  {
    icon: Puzzle,
    tag: "EXTEND",
    title: "Skills & MCP",
    description:
      "Extend agents with reusable skills and connect external tools through the Model Context Protocol.",
  },
  {
    icon: ShieldCheck,
    tag: "PRIVATE",
    title: "Self-hosted by default",
    description:
      "Runs against your own backend and your own model. No third-party routing, no data leaving your control.",
  },
  {
    icon: Boxes,
    tag: "MODELS",
    title: "Bring your own model",
    description:
      "Wire in the model you trust. Swap providers or point at private weights without changing your workflow.",
  },
];

export interface CollaborationItem {
  title: string;
  description: string;
}

/** Points in the team collaboration section. */
export const COLLABORATION: CollaborationItem[] = [
  {
    title: "Shared workspaces",
    description:
      "Bring your team into the same conversations, workspaces, and agent runs — everyone sees the same source of truth.",
  },
  {
    title: "Reviewable by design",
    description:
      "Every agent action is transcripted: commands, diffs, and reasoning are there for a teammate to audit or resume.",
  },
  {
    title: "Handoff without friction",
    description:
      "Share a conversation link to pass work to a colleague, or let an automation kick off the next stage for you.",
  },
];

export interface PlanTier {
  name: string;
  price: string;
  cadence: string;
  description: string;
  features: string[];
  cta: string;
  featured: boolean;
}

/** The "other versions" — product tiers. */
export const TIERS: PlanTier[] = [
  {
    name: "Community",
    price: "Free",
    cadence: "self-hosted",
    description: "Run the full workspace on your own machine, forever.",
    features: [
      "Unlimited local conversations",
      "Bring your own model & keys",
      "Skills, MCP & terminal tools",
      "Single workspace",
    ],
    cta: "Start building",
    featured: false,
  },
  {
    name: "Team",
    price: "Pro",
    cadence: "per seat",
    description: "Collaboration, shared workspaces, and durable automations.",
    features: [
      "Everything in Community",
      "Shared team workspaces",
      "Durable scheduled automations",
      "Role-based access & audit trail",
      "Priority support",
    ],
    cta: "Get started",
    featured: true,
  },
  {
    name: "Enterprise",
    price: "Custom",
    cadence: "annual",
    description: "Hardened deployment on your infrastructure at any scale.",
    features: [
      "Everything in Team",
      "SSO & SCIM provisioning",
      "Private model hosting",
      "Dedicated onboarding & SLA",
    ],
    cta: "Contact sales",
    featured: false,
  },
];

export interface MetricItem {
  value: string;
  label: string;
}

/** Small credibility strip under the hero. */
export const METRICS: MetricItem[] = [
  { value: "100%", label: "Self-hosted" },
  { value: "Any", label: "Model provider" },
  { value: "24/7", label: "Durable automations" },
  { value: "0", label: "Data sent to us" },
];
