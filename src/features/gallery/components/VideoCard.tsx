import Image from "next/image";

import {
  Play,
  Video,
  Clock3,
  CalendarDays,
} from "lucide-react";

import type {
  GalleryVideo,
} from "@/data/videos";

interface VideoCardProps {
  video: GalleryVideo;
  onPlay: () => void;
}

export default function VideoCard({
  video,
  onPlay,
}: VideoCardProps) {
  return (
    <article className="
      group flex h-full min-w-0
      flex-col overflow-hidden
      rounded-lg border border-border
      bg-surface transition-shadow
      hover:border-secondary/50
      hover:shadow-md
    ">

      {/* Video Thumbnail */}

      <button
        type="button"
        onClick={onPlay}
        aria-label={`Play ${video.title}`}
        className="
          relative block aspect-video
          w-full overflow-hidden
          bg-primary/5
        "
      >

        {video.thumbnail ? (

          <Image
            src={video.thumbnail}
            alt={video.title}
            fill
            sizes="
              (max-width: 639px) 100vw,
              (max-width: 1023px) 50vw,
              380px
            "
            className="
              object-cover transition-transform
              duration-500
              group-hover:scale-105
            "
          />

        ) : (

          <div className="
            flex h-full items-center
            justify-center text-primary
          ">
            <Video size={32} />
          </div>

        )}

        {/* Overlay */}

        <div className="
          absolute inset-0 bg-black/15
          transition-colors
          group-hover:bg-black/30
        " />

        {/* Play Button */}

        <div className="
          absolute inset-0 flex
          items-center justify-center
        ">

          <span className="
            flex size-10 items-center
            justify-center rounded-full
            bg-primary/90 text-white
            shadow-md transition-transform
            group-hover:scale-110
            sm:size-12
          ">

            <Play
              size={19}
              fill="currentColor"
              className="ms-0.5"
            />

          </span>

        </div>

        {/* Duration */}

        {video.duration && (

          <span className="
            absolute bottom-2 right-2
            rounded bg-black/75
            px-1.5 py-0.5
            text-[10px] font-medium
            text-white
          ">
            {video.duration}
          </span>

        )}

        {/* Thumbnail Type */}

        {video.thumbnailIsIllustration && (

          <span className="
            absolute left-2 top-2
            rounded bg-black/65
            px-1.5 py-0.5
            text-[9px] text-white
          ">
            Illustration
          </span>

        )}

      </button>

      {/* Video Information */}

      <div className="
        flex flex-1 flex-col
        p-3
      ">

        <span className="
          mb-1 text-[11px]
          font-semibold text-primary
        ">
          {video.category}
        </span>

        <h3 className="
          break-words text-sm
          font-semibold leading-5
          text-primary sm:text-[15px]
        ">
          {video.title}
        </h3>

        <p className="
          mt-1.5 flex-1
          text-xs leading-5
          text-gray-600
        ">
          {video.description}
        </p>

        {/* Duration and Date */}

        {(video.duration || video.publishedDate) && (

          <div className="
            mt-3 flex flex-wrap
            items-center gap-3
            border-t border-border
            pt-2
          ">

            {video.duration && (

              <span className="
                flex items-center gap-1
                text-[11px] text-gray-500
              ">
                <Clock3 size={13} />

                {video.duration}
              </span>

            )}

            {video.publishedDate && (

              <span className="
                flex items-center gap-1
                text-[11px] text-gray-500
              ">
                <CalendarDays size={13} />

                {video.publishedDate}
              </span>

            )}

          </div>

        )}

      </div>

    </article>
  );
}