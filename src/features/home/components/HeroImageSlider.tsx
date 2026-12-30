"use client";

import { useEffect, useState } from "react";

import Image from "next/image";

import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
} from "lucide-react";

import { heroSlides } from "@/data/heroSlides";

export default function HeroImageSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const [isPlaying, setIsPlaying] = useState(true);

  const [isHovered, setIsHovered] = useState(false);

  const totalSlides = heroSlides.length;

  // ==========================================
  // AUTOMATIC SLIDE CHANGE
  // ==========================================

  useEffect(() => {
    if (
      !isPlaying ||
      isHovered ||
      totalSlides <= 1
    ) {
      return;
    }

    const timer = window.setTimeout(() => {
      setCurrentIndex(
        (previous) =>
          (previous + 1) % totalSlides
      );
    }, 5000);

    return () => {
      window.clearTimeout(timer);
    };
  }, [
    currentIndex,
    isPlaying,
    isHovered,
    totalSlides,
  ]);

  // ==========================================
  // PREVIOUS SLIDE
  // ==========================================

  const previousSlide = () => {
    setCurrentIndex(
      (previous) =>
        (previous - 1 + totalSlides) % totalSlides
    );
  };

  // ==========================================
  // NEXT SLIDE
  // ==========================================

  const nextSlide = () => {
    setCurrentIndex(
      (previous) =>
        (previous + 1) % totalSlides
    );
  };

  if (totalSlides === 0) {
    return null;
  }

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      aria-label="Madarsa campus image gallery"
      className="relative"
    >

      {/* Decorative Golden Border */}

      <div
        aria-hidden="true"
        className="
          absolute inset-0
          translate-x-1.5 translate-y-1.5
          rounded-2xl
          border border-secondary/50
        "
      />

      {/* ==================================
          SLIDER CONTAINER
      ================================== */}

      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="
          relative h-[230px]
          overflow-hidden rounded-2xl
          border border-secondary/60
          bg-primary
          sm:h-[280px]
          lg:h-[330px]
          xl:h-[355px]
        "
      >

        {/* Banner Images */}

        {heroSlides.map((slide, index) => (

          <div
            key={slide.id}
            aria-hidden={index !== currentIndex}
            className={`
              absolute inset-0
              transition-opacity duration-700
              motion-reduce:transition-none
              ${
                index === currentIndex
                  ? "opacity-100"
                  : "pointer-events-none opacity-0"
              }
            `}
          >

            <Image
              src={slide.image}
              alt={slide.alt}
              fill
              loading={index === 0 ? "eager" : "lazy"}
              fetchPriority={
                index === 0 ? "high" : "auto"
              }
              sizes="
                (max-width: 1023px) 100vw,
                50vw
              "
              className="
                object-cover object-center
              "
            />

          </div>

        ))}

        {/* Bottom Gradient */}

        <div
          aria-hidden="true"
          className="
            pointer-events-none
            absolute inset-x-0 bottom-0
            h-20
            bg-gradient-to-t
            from-black/60 to-transparent
          "
        />

        {totalSlides > 1 && (

          <>

            {/* Previous Button */}

            <button
              type="button"
              onClick={previousSlide}
              aria-label="Previous banner image"
              className="
                absolute start-3 top-1/2
                z-10 flex size-9
                -translate-y-1/2
                items-center justify-center
                rounded-full
                bg-black/45 text-white
                backdrop-blur-sm
                transition-colors
                hover:bg-primary
              "
            >
              <ChevronLeft size={21} />
            </button>

            {/* Next Button */}

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next banner image"
              className="
                absolute end-3 top-1/2
                z-10 flex size-9
                -translate-y-1/2
                items-center justify-center
                rounded-full
                bg-black/45 text-white
                backdrop-blur-sm
                transition-colors
                hover:bg-primary
              "
            >
              <ChevronRight size={21} />
            </button>

            {/* ==================================
                IMAGE INDICATORS
            ================================== */}

            <div
              className="
                absolute inset-x-0 bottom-4
                z-10 flex items-center
                justify-center gap-2
              "
            >

              {heroSlides.map((slide, index) => (

                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setCurrentIndex(index)}
                  aria-label={`Go to banner ${index + 1}`}
                  aria-pressed={index === currentIndex}
                  className="
                    flex h-6 items-center
                    justify-center px-1
                  "
                >

                  <span
                    className={`
                      block h-2 rounded-full
                      transition-all duration-300
                      ${
                        index === currentIndex
                          ? "w-7 bg-secondary"
                          : "w-2 bg-white/70"
                      }
                    `}
                  />

                </button>

              ))}

            </div>

            {/* Play / Pause Button */}

            <button
              type="button"
              onClick={() =>
                setIsPlaying((previous) => !previous)
              }
              aria-label={
                isPlaying
                  ? "Pause banner slideshow"
                  : "Play banner slideshow"
              }
              className="
                absolute bottom-3 end-3
                z-10 flex size-8
                items-center justify-center
                rounded-full
                bg-black/45 text-white
                backdrop-blur-sm
                hover:bg-primary
              "
            >

              {isPlaying ? (
                <Pause size={15} />
              ) : (
                <Play size={15} />
              )}

            </button>

          </>

        )}

        <span
          className="sr-only"
          aria-live={isPlaying ? "off" : "polite"}
        >
          Image {currentIndex + 1} of {totalSlides}
        </span>

      </div>

    </div>
  );
}