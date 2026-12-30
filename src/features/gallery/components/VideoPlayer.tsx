"use client";

import {
  useEffect,
  useRef,
} from "react";

import { X } from "lucide-react";

import {
  hasValidVideoSource,
  type GalleryVideo,
} from "@/data/videos";

interface VideoPlayerProps {
  video: GalleryVideo;
  onClose: () => void;
}

export default function VideoPlayer({
  video,
  onClose,
}: VideoPlayerProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  // ========================================
  // OPEN VIDEO PLAYER
  // ========================================

  useEffect(() => {
    const dialog = dialogRef.current;

    if (dialog && !dialog.open) {
      dialog.showModal();
    }

    return () => {
      if (dialog?.open) {
        dialog.close();
      }
    };
  }, []);

  const closePlayer = () => {
    dialogRef.current?.close();
    onClose();
  };

  if (
    !video.source ||
    !hasValidVideoSource(video)
  ) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label={`Video player: ${video.title}`}
      onCancel={(event) => {
        event.preventDefault();
        closePlayer();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closePlayer();
        }
      }}
      className="
        fixed inset-0 m-auto
        w-[94vw] max-w-[800px]
        max-h-[92dvh] overflow-y-auto
        rounded-xl border border-white/10
        bg-[#111915] p-0 text-white
        shadow-2xl backdrop:bg-black/85
      "
    >

      {/* Player Header */}

      <div className="
        flex items-center justify-between
        gap-3 border-b border-white/10
        p-2.5 sm:p-3
      ">

        <div className="min-w-0">

          <h2 className="
            truncate text-sm
            font-semibold
          ">
            {video.title}
          </h2>

          <p className="
            mt-0.5 text-[11px]
            text-white/60
          ">
            {video.category}
          </p>

        </div>

        <button
          type="button"
          onClick={closePlayer}
          aria-label="Close video"
          className="
            flex size-9 shrink-0
            items-center justify-center
            rounded-lg bg-white/10
            hover:bg-white/20
          "
        >
          <X size={18} />
        </button>

      </div>

      {/* Video */}

      <div className="
        relative aspect-video
        max-h-[65dvh] w-full bg-black
      ">

        {video.source.type === "youtube" ? (

          <iframe
            title={video.title}
            src={`https://www.youtube-nocookie.com/embed/${video.source.videoId}`}
            className="
              absolute inset-0
              size-full border-0
            "
            allowFullScreen
            allow="encrypted-media; picture-in-picture"
            referrerPolicy="strict-origin-when-cross-origin"
          />

        ) : (

          <video
            src={video.source.url}
            controls
            playsInline
            preload="metadata"
            poster={video.thumbnail}
            className="
              absolute inset-0
              size-full object-contain
            "
          >
            Your browser does not support
            video playback.
          </video>

        )}

      </div>

      {/* Description */}

      <div className="
        border-t border-white/10
        p-3
      ">

        <p className="
          text-xs leading-5
          text-white/70
        ">
          {video.description}
        </p>

      </div>

    </dialog>
  );
}