import type { Metadata } from "next";
import { HomeExperience } from "@/components/home/home-experience";

export const metadata: Metadata = {
  title: "Home — AURELIA Concierge",
  description:
    "Explore curated spas, salons, longevity clinics, and reserve live time slots instantly.",
};

export default function HomePage() {
  return <HomeExperience />;
}
