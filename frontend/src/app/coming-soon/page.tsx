import type { Metadata } from "next";
import { ComingSoonExperience } from "@/components/pages/coming-soon-experience";

export const metadata: Metadata = {
  title: "Opening Soon",
  description:
    "A calm, private space for honest questions and sincere conversation is opening soon.",
};

export default function ComingSoonPage() {
  return <ComingSoonExperience />;
}
