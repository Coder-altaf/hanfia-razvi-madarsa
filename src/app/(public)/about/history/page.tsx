import type { Metadata } from "next";

import HistoryHero from "@/features/about/components/HistoryHero";
import HistoryOverview from "@/features/about/components/HistoryOverview";
import HistoryTimeline from "@/features/about/components/HistoryTimeline";
import HistoryGallery from "@/features/about/components/HistoryGallery";

import AboutCTA from "@/features/about/components/AboutCTA";

export const metadata: Metadata = {
  title: "Our History | MAKTAB HANFIA RAZWIA",

  description:
    "Explore the educational journey, history and campus development of Maktab Hanfia Razwia.",
};

export default function HistoryPage() {
  return (
    <>
      <HistoryHero />

      <HistoryOverview />

      <HistoryTimeline />

      <HistoryGallery />

      <AboutCTA />
    </>
  );
}