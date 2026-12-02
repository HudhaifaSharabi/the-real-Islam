import { ComingSoonExperience } from "@/components/pages/coming-soon-experience";
import { HomeExperience } from "@/components/sections/home-experience";

/**
 * Root Landing Route:
 * - Defaults to the Editorial Coming Soon / Waitlist page so deploying to your live domain
 *   presents a finished, human-crafted invitation immediately.
 * - Set NEXT_PUBLIC_SITE_MODE=live when ready to launch the full experience on "/".
 * - The full interactive Hero & platform under development is always accessible at "/preview".
 */
export default function RootPage() {
  const isLive = process.env.NEXT_PUBLIC_SITE_MODE === "live";

  if (isLive) {
    return <HomeExperience />;
  }

  return <ComingSoonExperience />;
}
