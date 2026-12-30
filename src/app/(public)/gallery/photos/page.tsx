import type { Metadata } from "next";

import {
  galleryPageData,
} from "@/data/gallery";

import GalleryHero from "@/features/gallery/components/GalleryHero";

import PhotoGallery from "@/features/gallery/components/PhotoGallery";

export const metadata: Metadata = {
  title:
    "Photo Gallery | MAKTAB HANFIA RAZWIA",

  description:
    "Explore campus photographs, classroom activities and the educational gallery of Maktab Hanfia Razwia.",
};

export default function PhotoGalleryPage() {
  return (
    <>
      <GalleryHero
        title={galleryPageData.hero.title}
        description={
          galleryPageData.hero.description
        }
      />

      <PhotoGallery />
    </>
  );
}