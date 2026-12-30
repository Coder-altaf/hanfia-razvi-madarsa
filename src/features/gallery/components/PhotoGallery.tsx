"use client";

import {
  useMemo,
  useState,
} from "react";

import Image from "next/image";

import {
  Maximize2,
  Images,
} from "lucide-react";

import { galleryPhotos } from "@/data/gallery";

import PhotoLightbox from "./PhotoLightbox";

export default function PhotoGallery() {
  const [category, setCategory] =
    useState("All Photos");

  const [selectedIndex, setSelectedIndex] =
    useState<number | null>(null);

  // ========================================
  // ACTIVE PHOTOS
  // ========================================

  const activePhotos = useMemo(() => {
    return galleryPhotos
      .filter((photo) => photo.isActive)
      .sort(
        (a, b) =>
          a.displayOrder - b.displayOrder
      );
  }, []);

  // ========================================
  // CATEGORIES
  // ========================================

  const categories = useMemo(() => {
    return [
      "All Photos",

      ...Array.from(
        new Set(
          activePhotos.map(
            (photo) => photo.category
          )
        )
      ),
    ];
  }, [activePhotos]);

  // ========================================
  // FILTERED PHOTOS
  // ========================================

  const filteredPhotos = useMemo(() => {
    return activePhotos.filter(
      (photo) =>
        category === "All Photos" ||
        photo.category === category
    );
  }, [activePhotos, category]);

  // ========================================
  // PREVIOUS PHOTO
  // ========================================

  const handlePrevious = () => {
    setSelectedIndex((previous) => {
      if (
        previous === null ||
        filteredPhotos.length === 0
      ) {
        return previous;
      }

      return (
        (
          previous -
          1 +
          filteredPhotos.length
        ) % filteredPhotos.length
      );
    });
  };

  // ========================================
  // NEXT PHOTO
  // ========================================

  const handleNext = () => {
    setSelectedIndex((previous) => {
      if (
        previous === null ||
        filteredPhotos.length === 0
      ) {
        return previous;
      }

      return (
        (previous + 1) %
        filteredPhotos.length
      );
    });
  };

  return (
    <section className="bg-background py-4 md:py-6">

      <div className="
        mx-auto w-full max-w-[1200px]
        px-3 sm:px-6
      ">

        {/* Category Filters */}

        <div className="
          mb-3 flex flex-wrap
          items-center justify-center
          gap-1.5 sm:gap-2
        ">

          {categories.map((item) => (

            <button
              key={item}
              type="button"
              aria-pressed={category === item}
              onClick={() => {
                setCategory(item);
                setSelectedIndex(null);
              }}
              className={`
                min-h-9 rounded-md border
                px-3 py-1.5 text-xs
                font-medium transition-colors

                ${
                  category === item
                    ? "border-primary bg-primary text-white"
                    : "border-border bg-surface text-primary hover:border-primary"
                }
              `}
            >
              {item}
            </button>

          ))}

        </div>

        {/* Photo Counter */}

        <div className="
          mb-3 flex items-center
          gap-1.5 text-xs text-gray-500
        ">

          <Images
            size={15}
            className="text-primary"
          />

          <span aria-live="polite">
            Showing {filteredPhotos.length} of{" "}
            {activePhotos.length} photos
          </span>

        </div>

        {/* Responsive Photo Grid */}

        {filteredPhotos.length > 0 ? (

          <div className="
            grid grid-cols-1 gap-3
            min-[360px]:grid-cols-2
            md:grid-cols-3
            lg:grid-cols-4
          ">

            {filteredPhotos.map((photo, index) => (

              <button
                key={photo.id}
                type="button"
                onClick={() =>
                  setSelectedIndex(index)
                }
                aria-label={`View ${photo.title}`}
                className="
                  group flex h-full min-w-0
                  flex-col overflow-hidden
                  rounded-lg border border-border
                  bg-surface text-start
                  transition-shadow
                  hover:border-secondary/50
                  hover:shadow-md
                  focus-visible:outline-2
                  focus-visible:outline-primary
                "
              >

                {/* Photo */}

                <div className="
                  relative aspect-[4/3]
                  w-full overflow-hidden
                  bg-primary/5
                  sm:aspect-[16/10]
                ">

                  <Image
                    src={photo.image}
                    alt={photo.alt}
                    fill
                    sizes="
                      (max-width: 359px) 100vw,
                      (max-width: 767px) 50vw,
                      (max-width: 1023px) 33vw,
                      (max-width: 1199px) 25vw,
                      280px
                    "
                    className="
                      object-cover transition-transform
                      duration-500
                      group-hover:scale-105
                    "
                  />

                  {/* Image Type */}

                  {photo.imageType ===
                    "illustration" && (

                      <span className="
                        absolute left-1.5 top-1.5
                        rounded bg-black/70
                        px-1.5 py-0.5
                        text-[9px] text-white
                      ">
                        Illustration
                      </span>

                    )}

                  {photo.imageType ===
                    "enhanced" && (

                      <span className="
                        absolute left-1.5 top-1.5
                        rounded bg-black/70
                        px-1.5 py-0.5
                        text-[9px] text-white
                      ">
                        Enhanced
                      </span>

                    )}

                  {/* Expand Icon */}

                  <div className="
                    absolute bottom-2 right-2
                    rounded-md bg-black/60
                    p-1.5 text-white
                    transition-colors
                    group-hover:bg-primary
                  ">

                    <Maximize2 size={14} />

                  </div>

                </div>

                {/* Photo Information */}

                <div className="flex-1 p-2.5 sm:p-3">

                  <h3 className="
                    break-words text-[13px]
                    font-semibold leading-5
                    text-primary
                    sm:text-sm
                  ">
                    {photo.title}
                  </h3>

                  <p className="
                    mt-1 text-[11px]
                    leading-4 text-gray-500
                  ">
                    {photo.category}
                  </p>

                </div>

              </button>

            ))}

          </div>

        ) : (

          <div className="
            rounded-xl border border-dashed
            border-border bg-surface
            px-4 py-8 text-center
          ">

            <Images
              size={28}
              className="mx-auto mb-3 text-primary"
            />

            <h2 className="
              font-serif text-lg
              font-bold text-primary
            ">
              No Photos Available
            </h2>

            <p className="
              mt-2 text-xs text-gray-500
              sm:text-sm
            ">
              Please check another category.
            </p>

          </div>

        )}

      </div>

      {/* Photo Lightbox */}

      {selectedIndex !== null && (

        <PhotoLightbox
          photos={filteredPhotos}
          currentIndex={selectedIndex}
          onClose={() =>
            setSelectedIndex(null)
          }
          onPrevious={handlePrevious}
          onNext={handleNext}
        />

      )}

    </section>
  );
}