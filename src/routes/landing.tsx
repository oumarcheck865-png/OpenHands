import type { MetaFunction } from "react-router";
import { BRAND } from "#/config/brand";
import { LandingPage } from "#/components/features/landing/landing-page";

export const meta: MetaFunction = () => [
  { title: `${BRAND.name} — ${BRAND.tagline}` },
  { name: "description", content: BRAND.description },
];

export default function LandingRoute() {
  return <LandingPage />;
}
