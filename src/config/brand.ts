/**
 * Central brand + model configuration.
 *
 * This is a PLACEHOLDER identity used by the public landing page and auth
 * screens. It exists so the product can be rebranded from a single file:
 * change the values here and every marketing surface updates.
 *
 * Replace `NAME`, `TAGLINE`, `MODEL`, and the links below with your own brand
 * and your own model when you are ready. Nothing here talks to a hosted cloud
 * service — it is pure presentation config.
 */
export const BRAND = {
  /** Product / company name shown in the nav, hero, and footer. */
  name: "Northstar",
  /** Short one-liner used under the logo and in meta tags. */
  tagline: "The autonomous engineering workspace",
  /** Longer marketing description for the hero + meta description. */
  description:
    "Northstar runs capable AI software engineers on your own infrastructure. Plan, write, review, and ship code with agents your whole team can steer.",
  /** The name of YOUR model / harness, surfaced across the landing page. */
  model: {
    name: "Northstar Core",
    /** Short label for the model chip / badges. */
    shortName: "Core",
    /** One-line positioning for the model. */
    blurb: "Your model, your weights, your rules — no third-party routing.",
  },
  /** Where the primary CTAs lead once a user is authenticated. */
  appPath: "/conversations",
  /** External links (safe placeholders — swap for your own). */
  links: {
    docs: "https://docs.example.com",
    github: "https://github.com",
    contact: "mailto:hello@example.com",
  },
} as const;

export type Brand = typeof BRAND;
