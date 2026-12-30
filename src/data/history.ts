// ==========================================
// HISTORY TYPES
// ==========================================

export interface HistoryMilestone {
  id: string;
  year: string | null;
  title: string;
  description: string;
  icon: string;
  image?: string;
}

export interface HistoryPhoto {
  id: string;
  title: string;
  image: string;
  alt: string;
  year?: string;
}

// ==========================================
// HISTORY PAGE DATA
// ==========================================

export const historyData = {
  hero: {
    title: "Our History",

    description:
      "A journey of faith, knowledge and dedication to education.",
  },

  overview: {
    eyebrow: "Our Journey",

    title: "The Story of",

    highlightedTitle: "Maktab Hanfia Razwia",

    establishedYear: null as string | null,

    image: "/images/banners/hero-banner.png",

    imageAlt: "Maktab Hanfia Razwia Campus",

    description: [
      "The educational journey of MAKTAB HANFIA RAZWIA reflects its commitment to Islamic learning, knowledge and character development.",

      "This page brings together the institution's foundation, educational journey, campus development and important historical milestones.",

      "Detailed historical records will be added as they are verified by the institution.",
    ],
  },

  timeline: {
    title: "Our Journey Through Time",

    description:
      "Exploring the important stages of our educational journey.",
  },

  closing: {
    title: "Continuing Our Educational Journey",

    description:
      "Committed to nurturing faith, knowledge and noble character.",
  },
};

// ==========================================
// HISTORICAL MILESTONES
// ==========================================

export const historyMilestones: HistoryMilestone[] = [
  {
    id: "foundation",
    year: null,
    title: "The Beginning",
    description:
      "Foundation details and the original educational purpose of the madarsa will be published here.",
    icon: "Landmark",
  },
  {
    id: "education",
    year: null,
    title: "Educational Development",
    description:
      "Verified information about the development of educational programs and teaching activities will be added here.",
    icon: "BookOpen",
  },
  {
    id: "campus",
    year: null,
    title: "Campus Development",
    description:
      "Historical details of campus infrastructure and educational facilities will be published here.",
    icon: "Building2",
  },
  {
    id: "present",
    year: null,
    title: "Present Journey",
    description:
      "Explore the current institution and its educational activities.",
    icon: "GraduationCap",
  },
];

// ==========================================
// HISTORY GALLERY
// ==========================================

export const historyPhotos: HistoryPhoto[] = [
  {
    id: "campus-01",
    title: "Present Campus",
    image: "/images/banners/hero-banner.png",
    alt: "Present campus of Maktab Hanfia Razwia",
  },
];