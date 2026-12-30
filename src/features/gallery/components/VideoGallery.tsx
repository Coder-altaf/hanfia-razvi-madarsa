"use client";

import {
  useMemo,
  useState,
} from "react";

import {
  Search,
  X,
  Video,
} from "lucide-react";

import {
  galleryVideos,
  hasValidVideoSource,
  type GalleryVideo,
} from "@/data/videos";

import VideoCard from "./VideoCard";

import VideoPlayer from "./VideoPlayer";

export default function VideoGallery() {
  const [search, setSearch] =
    useState("");

  const [category, setCategory] =
    useState("All Videos");

  const [selectedVideo, setSelectedVideo] =
    useState<GalleryVideo | null>(null);

  // ========================================
  // ACTIVE VIDEOS
  // ========================================

  const activeVideos = useMemo(() => {
    return galleryVideos
      .filter(
        (video) =>
          video.isActive &&
          hasValidVideoSource(video)
      )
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
      "All Videos",

      ...Array.from(
        new Set(
          activeVideos.map(
            (video) => video.category
          )
        )
      ),
    ];
  }, [activeVideos]);

  // ========================================
  // FILTER VIDEOS
  // ========================================

  const filteredVideos = useMemo(() => {
    const query = search.trim().toLowerCase();

    return activeVideos.filter((video) => {
      const matchesCategory =
        category === "All Videos" ||
        video.category === category;

      const matchesSearch = [
        video.title,
        video.category,
        video.description,
      ]
        .join(" ")
        .toLowerCase()
        .includes(query);

      return (
        matchesCategory &&
        matchesSearch
      );
    });
  }, [activeVideos, category, search]);

  const resetFilters = () => {
    setSearch("");
    setCategory("All Videos");
  };

  return (
    <section className="bg-background py-4 md:py-6">

      <div className="
        mx-auto w-full max-w-[1200px]
        px-3 sm:px-6
      ">

        {/* ==================================
            COMPACT SEARCH AND FILTERS
        ================================== */}

        {activeVideos.length > 0 && (

          <>

            <div className="
              mb-3 flex flex-col gap-3
              rounded-lg border border-border
              bg-surface p-2.5 sm:p-3
              lg:flex-row lg:items-center
              lg:justify-between
            ">

              {/* Categories */}

              <div className="
                flex min-w-0 flex-wrap gap-1.5
              ">

                {categories.map((item) => (

                  <button
                    type="button"
                    key={item}
                    aria-pressed={category === item}
                    onClick={() =>
                      setCategory(item)
                    }
                    className={`
                      min-h-9 rounded-md border
                      px-3 py-1.5 text-xs
                      font-medium transition-colors

                      ${
                        category === item
                          ? "border-primary bg-primary text-white"
                          : "border-border text-primary hover:bg-primary/5"
                      }
                    `}
                  >
                    {item}
                  </button>

                ))}

              </div>

              {/* Search */}

              <div className="
                relative w-full shrink-0
                lg:max-w-[250px]
              ">

                <Search
                  size={16}
                  className="
                    pointer-events-none absolute
                    left-3 top-1/2
                    -translate-y-1/2
                    text-gray-400
                  "
                />

                <input
                  type="search"
                  aria-label="Search videos"
                  value={search}
                  onChange={(event) =>
                    setSearch(event.target.value)
                  }
                  placeholder="Search videos..."
                  className="
                    h-10 w-full rounded-md
                    border border-border
                    bg-background
                    pl-9 pr-9 text-base
                    outline-none sm:text-sm
                    focus:border-primary
                    [&::-webkit-search-cancel-button]:appearance-none
                  "
                />

                {search && (

                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() =>
                      setSearch("")
                    }
                    className="
                      absolute right-2 top-1/2
                      flex size-7 -translate-y-1/2
                      items-center justify-center
                      text-gray-400
                      hover:text-primary
                    "
                  >
                    <X size={15} />
                  </button>

                )}

              </div>

            </div>

            <p
              aria-live="polite"
              className="
                mb-3 flex items-center
                gap-1.5 text-xs
                text-gray-500
              "
            >

              <Video
                size={15}
                className="text-primary"
              />

              Showing {filteredVideos.length} of{" "}
              {activeVideos.length} videos

            </p>

          </>

        )}

        {/* ==================================
            RESPONSIVE VIDEO GRID
        ================================== */}

        {filteredVideos.length > 0 ? (

          <div className="
            grid grid-cols-1 gap-3
            sm:grid-cols-2
            lg:grid-cols-3
          ">

            {filteredVideos.map((video) => (

              <VideoCard
                key={video.id}
                video={video}
                onPlay={() =>
                  setSelectedVideo(video)
                }
              />

            ))}

          </div>

        ) : (

          <div className="
            mx-auto max-w-md
            rounded-lg border border-dashed
            border-border bg-surface
            px-4 py-7 text-center
          ">

            <div className="
              mx-auto mb-3 inline-flex
              rounded-lg bg-primary/10
              p-3 text-primary
            ">
              <Video size={26} />
            </div>

            <h2 className="
              font-serif text-lg
              font-bold text-primary
            ">

              {activeVideos.length === 0
                ? "Videos Coming Soon"
                : "No Videos Found"}

            </h2>

            <p className="
              mt-2 text-xs leading-5
              text-gray-600 sm:text-sm
            ">

              {activeVideos.length === 0
                ? "Official video recordings will be available here once published."
                : "Try a different search or category."}

            </p>

            {activeVideos.length > 0 && (

              <button
                type="button"
                onClick={resetFilters}
                className="
                  mt-3 rounded-md bg-primary
                  px-3 py-2 text-xs
                  font-semibold text-white
                "
              >
                Clear Filters
              </button>

            )}

          </div>

        )}

      </div>

      {/* Video Player */}

      {selectedVideo && (

        <VideoPlayer
          video={selectedVideo}
          onClose={() =>
            setSelectedVideo(null)
          }
        />

      )}

    </section>
  );
}