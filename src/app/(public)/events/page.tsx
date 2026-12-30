import type { Metadata } from "next";

import EventsHero from "@/features/events/components/EventsHero";

import EventsSection from "@/features/events/components/EventsSection";

export const metadata: Metadata = {
  title:
    "Events & Jalsa | MAKTAB HANFIA RAZWIA",

  description:
    "Explore upcoming and past events, Jalsa programs and educational activities at Maktab Hanfia Razwia.",
};

export default function EventsPage() {
  return (
    <>
      <EventsHero />

      <EventsSection />
    </>
  );
}