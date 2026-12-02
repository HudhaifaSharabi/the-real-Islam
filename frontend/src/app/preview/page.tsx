import type { Metadata } from "next";
import { HomeExperience } from "@/components/sections/home-experience";

export const metadata: Metadata = {
  title: "Platform Preview",
  robots: {
    index: false,
    follow: false,
  },
};

export default function PreviewPage() {
  return <HomeExperience />;
}
