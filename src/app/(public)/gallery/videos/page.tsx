import type { Metadata } from "next";

import {
  videoPageData,
} from "@/data/videos";

import GalleryHero from "@/features/gallery/components/GalleryHero";

import VideoGallery from "@/features/gallery/components/VideoGallery";

export const metadata: Metadata = {
  title:
    "Video Gallery | MAKTAB HANFIA RAZWIA",

  description:
    "Explore educational videos, Jalsa recordings and institutional activities from Maktab Hanfia Razwia.",
};

export default function VideoGalleryPage() {
  return (
    <>
      <GalleryHero
        title={videoPageData.title}
        description={videoPageData.description}
      />

      <VideoGallery />
    </>
  );
}