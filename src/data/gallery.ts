// ==========================================
// GALLERY TYPES
// ==========================================

export type GalleryCategory =
  | "Campus"
  | "Classrooms"
  | "Events"
  | "Facilities";

export interface GalleryPhoto {
  id: string;

  title: string;

  category: GalleryCategory;

  image: string;

  alt: string;

  description: string;

  imageType:
    | "original"
    | "enhanced"
    | "illustration";

  isActive: boolean;

  displayOrder: number;
}

// ==========================================
// GALLERY PAGE DATA
// ==========================================

export const galleryPageData = {
  hero: {
    title: "Photo Gallery",

    description:
      "Explore our campus, educational activities and institutional moments.",
  },
};

// ==========================================
// GALLERY PHOTOS
// ==========================================

export const galleryPhotos: GalleryPhoto[] = [
  {
    id: "campus-01",

    title: "Madarsa Campus",

    category: "Campus",

    image: "/images/facilities/campus.webp",

    alt: "Maktab Hanfia Razwia campus",

    description:
      "Campus image enhanced from a supplied institutional photograph.",

    imageType: "enhanced",

    isActive: true,

    displayOrder: 1,
  },

  {
    id: "classroom-01",

    title: "Classroom Learning",

    category: "Classrooms",

    image: "/images/facilities/classrooms.webp",

    alt: "Students learning inside a madrasa classroom",

    description:
      "Classroom image enhanced for presentation and student privacy.",

    imageType: "enhanced",

    isActive: true,

    displayOrder: 2,
  },

  {
    id: "jalsa-01",

    title: "Annual Jalsa",

    category: "Events",

    image: "/images/events/annual-jalsa.webp",

    alt: "Illustrative annual Jalsa gathering",

    description:
      "An AI-generated illustration of a Jalsa gathering.",

    imageType: "illustration",

    isActive: true,

    displayOrder: 3,
  },

  {
    id: "quran-competition-01",

    title: "Quran Recitation",

    category: "Events",

    image: "/images/events/quran-competition.webp",

    alt: "Illustration of Quran recitation with students wearing Imama Sharif",

    description:
      "An illustrative Quran recitation activity.",

    imageType: "illustration",

    isActive: true,

    displayOrder: 4,
  },

  {
    id: "award-ceremony-01",

    title: "Award Ceremony",

    category: "Events",

    image: "/images/events/award-ceremony.webp",

    alt: "Illustrative educational award ceremony",

    description:
      "An illustrative educational award presentation.",

    imageType: "illustration",

    isActive: true,

    displayOrder: 5,
  },

  {
    id: "community-event-01",

    title: "Community Event",

    category: "Events",

    image: "/images/events/community-event.webp",

    alt: "Illustrative community event hall",

    description:
      "A sample visual of an institutional gathering.",

    imageType: "illustration",

    isActive: true,

    displayOrder: 6,
  },

  // Enable after confirming availability.

  {
    id: "library-01",

    title: "Library",

    category: "Facilities",

    image: "/images/facilities/library.webp",

    alt: "Illustrative library interior",

    description:
      "Library facility concept. Not an actual campus photograph.",

    imageType: "illustration",

    isActive: false,

    displayOrder: 7,
  },
];

export default galleryPhotos;