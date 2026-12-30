"use client";

import {
  useRef,
  useEffect,
  type KeyboardEvent,
} from "react";

import Image from "next/image";

import {
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import type {
  GalleryPhoto,
} from "@/data/gallery";

interface PhotoLightboxProps {
  photos: GalleryPhoto[];
  currentIndex: number;
  onClose: () => void;
  onPrevious: () => void;
  onNext: () => void;
}

export default function PhotoLightbox({
  photos,
  currentIndex,
  onClose,
  onPrevious,
  onNext,
}: PhotoLightboxProps) {
  const dialogRef =
    useRef<HTMLDialogElement>(null);

  const photo = photos[currentIndex];

  // ========================================
  // OPEN DIALOG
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

  const closeViewer = () => {
    dialogRef.current?.close();
    onClose();
  };

  // ========================================
  // KEYBOARD NAVIGATION
  // ========================================

  const handleKeyboard = (
    event: KeyboardEvent<HTMLDialogElement>
  ) => {
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      onPrevious();
    }

    if (event.key === "ArrowRight") {
      event.preventDefault();
      onNext();
    }
  };

  if (!photo) {
    return null;
  }

  return (
    <dialog
      ref={dialogRef}
      aria-label="Photo viewer"
      onKeyDown={handleKeyboard}
      onCancel={(event) => {
        event.preventDefault();
        closeViewer();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          closeViewer();
        }
      }}
      className="
        fixed inset-0 m-auto
        w-[94vw] max-w-[880px]
        max-h-[92dvh] overflow-y-auto
        rounded-xl border border-white/10
        bg-[#111915] p-0 text-white
        shadow-2xl backdrop:bg-black/85
      "
    >

      {/* Header */}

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
            {photo.title}
          </h2>

          <p className="
            mt-0.5 text-[11px]
            text-white/60
          ">
            {currentIndex + 1} / {photos.length}
          </p>

        </div>

        <button
          type="button"
          aria-label="Close photo viewer"
          onClick={closeViewer}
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

      {/* Main Image */}

      <div className="
        relative h-[min(55dvh,360px)]
        w-full bg-black
        sm:h-[min(65dvh,520px)]
      ">

        <Image
          key={photo.id}
          src={photo.image}
          alt={photo.alt}
          fill
          sizes="(max-width: 900px) 94vw, 880px"
          className="object-contain"
        />

        {photos.length > 1 && (

          <>

            <button
              type="button"
              aria-label="Previous photo"
              onClick={onPrevious}
              className="
                absolute left-2 top-1/2
                flex size-10 -translate-y-1/2
                items-center justify-center
                rounded-full bg-black/65
                text-white hover:bg-black/90
              "
            >
              <ChevronLeft size={21} />
            </button>

            <button
              type="button"
              aria-label="Next photo"
              onClick={onNext}
              className="
                absolute right-2 top-1/2
                flex size-10 -translate-y-1/2
                items-center justify-center
                rounded-full bg-black/65
                text-white hover:bg-black/90
              "
            >
              <ChevronRight size={21} />
            </button>

          </>

        )}

      </div>

      {/* Caption */}

      <div className="
        border-t border-white/10
        p-3 text-center
      ">

        <p className="
          text-sm font-medium
        ">
          {photo.title}
        </p>

        <p className="
          mt-1 text-xs leading-5
          text-white/65
        ">
          {photo.description}
        </p>

        {photo.imageType === "illustration" && (

          <span className="
            mt-2 inline-flex rounded-md
            bg-amber-400/15 px-2 py-1
            text-[10px] text-amber-200
          ">
            AI-generated illustration
          </span>

        )}

        {photo.imageType === "enhanced" && (

          <span className="
            mt-2 inline-flex rounded-md
            bg-white/10 px-2 py-1
            text-[10px] text-white/80
          ">
            Enhanced Photo
          </span>

        )}

      </div>

    </dialog>
  );
}