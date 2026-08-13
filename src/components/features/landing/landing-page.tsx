import { LandingNav } from "./landing-nav";
import { LandingHero } from "./landing-hero";
import { LandingFeatures } from "./landing-features";
import { LandingCollaboration } from "./landing-collaboration";
import { LandingVersions } from "./landing-versions";
import { LandingFooter } from "./landing-footer";

export function LandingPage() {
  return (
    <div className="min-h-screen bg-base text-foreground">
      <LandingNav />
      <main>
        <LandingHero />
        <LandingFeatures />
        <LandingCollaboration />
        <LandingVersions />
      </main>
      <LandingFooter />
    </div>
  );
}
