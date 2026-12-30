// ==========================================
// VIDEO TYPES
// ==========================================

export type VideoCategory =
  | "Jalsa"
  | "Education"
  | "Competition"
  | "Campus"
  | "Community Event";

export type VideoSource =
  | {
      type: "youtube";
      videoId: string;
    }
  | {
      type: "local";
      url: string;
    };

export interface GalleryVideo {
  id: string;
  title: string;
  description: string;
  category: VideoCategory;
  thumbnail?: string;
  thumbnailIsIllustration?: boolean;
  source?: VideoSource;
  duration?: string;
  publishedDate?: string;
  isActive: boolean;
  displayOrder: number;
}

// ==========================================
// PAGE DATA
// ==========================================

export const videoPageData = {
  title: "Video Gallery",

  description:
    "Explore educational activities, Jalsa recordings and institutional programs.",
};

// ==========================================
// VIDEO RECORDS
// ==========================================

export const galleryVideos: GalleryVideo[] = [
  {
    id: "annual-jalsa",

    title: "Annual Jalsa",

    description:
      "Annual Jalsa recording from Maktab Hanfia Razwia.",

    category: "Jalsa",

    thumbnail:
      "/images/events/annual-jalsa.webp",

    thumbnailIsIllustration: true,

    isActive: false,

    displayOrder: 1,
  },

  {
    id: "quran-competition",

    title: "Quran Recitation Competition",

    description:
      "Quran recitation competition recording.",

    category: "Competition",

    thumbnail:
      "/images/events/quran-competition.webp",

    thumbnailIsIllustration: true,

    isActive: false,

    displayOrder: 2,
  },

  {
    id: "award-ceremony",

    title: "Educational Award Ceremony",

    description:
      "Educational award ceremony recording.",

    category: "Education",

    thumbnail:
      "/images/events/award-ceremony.webp",

    thumbnailIsIllustration: true,

    isActive: false,

    displayOrder: 3,
  },

  // ========================================
  // LOCAL DEMO VIDEO
  // ========================================

  {
    id: "campus-tour",

    title: "Explore Our Madarsa (Demo)",

    description:
      "A sample slideshow introducing MAKTAB HANFIA RAZWIA.",

    category: "Campus",

    thumbnail:
      "/images/facilities/campus.webp",

    thumbnailIsIllustration: true,

    source: {
      type: "local",
      url: "/videos/gallery/madarsa-demo.mp4",
    },

    duration: "00:12",

    isActive: true,

    displayOrder: 4,
  },
];

// ==========================================
// VALIDATE VIDEO SOURCE
// ==========================================

export function hasValidVideoSource(
  video: GalleryVideo
): boolean {
  if (!video.source) {
    return false;
  }

  if (video.source.type === "youtube") {
    return /^[A-Za-z0-9_-]{11}$/.test(
      video.source.videoId
    );
  }

  return (
    video.source.url.startsWith(
      "/videos/gallery/"
    ) &&
    !video.source.url.includes("..") &&
    !video.source.url.includes("\\") &&
    /\.(mp4|webm)$/i.test(video.source.url)
  );
}