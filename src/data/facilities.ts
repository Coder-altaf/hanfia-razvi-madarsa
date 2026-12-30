// ==========================================
// FACILITY TYPES
// ==========================================

export type FacilityCategory =
  | "Campus"
  | "Academic"
  | "Residential"
  | "Student Welfare"
  | "Religious";

// ==========================================
// FACILITY INTERFACE
// ==========================================

export interface Facility {
  id: string;

  title: string;

  description: string;

  category: FacilityCategory;

  image: string;

  imageAlt: string;

  imageIsIllustration?: boolean;

  isActive: boolean;

  displayOrder: number;
}

// ==========================================
// PAGE DATA
// ==========================================

export const facilitiesData = {
  hero: {
    title: "Campus & Facilities",

    description:
      "Explore the educational environment and student facilities of MAKTAB HANFIA RAZWIA.",
  },

  section: {
    eyebrow: "Our Campus",

    title: "Our Facilities",

    description:
      "Discover learning spaces, educational resources and student welfare facilities.",
  },
};

// ==========================================
// FACILITY RECORDS
// ==========================================

export const facilities: Facility[] = [
  // ========================================
  // 01. MADARSA CAMPUS
  // ========================================

  {
    id: "campus",

    title: "Madarsa Campus",

    description:
      "Campus spaces for education and student development.",

    category: "Campus",

    image: "/images/facilities/campus.webp",

    imageAlt: "Illustrative madarsa campus",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 1,
  },

  // ========================================
  // 02. CLASSROOMS
  // ========================================

  {
    id: "classrooms",

    title: "Classrooms",

    description:
      "Dedicated learning spaces for students and educational activities.",

    category: "Academic",

    image: "/images/facilities/classrooms.webp",

    imageAlt: "Madarsa classroom illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 2,
  },

  // ========================================
  // 03. LIBRARY
  // ========================================

  {
    id: "library",

    title: "Library",

    description:
      "Islamic books, educational materials and reading resources.",

    category: "Academic",

    image: "/images/facilities/library.webp",

    imageAlt: "Madarsa library illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 3,
  },

  // ========================================
  // 04. HOSTEL
  // ========================================

  {
    id: "hostel",

    title: "Hostel",

    description:
      "Residential accommodation information for students.",

    category: "Residential",

    image: "/images/facilities/hostel.webp",

    imageAlt: "Student hostel illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 4,
  },

  // ========================================
  // 05. MESS & DINING
  // ========================================

  {
    id: "mess",

    title: "Mess & Dining Hall",

    description:
      "Dining spaces and student meal facilities.",

    category: "Residential",

    image: "/images/facilities/mess.webp",

    imageAlt: "Student dining hall illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 5,
  },

  // ========================================
  // 06. PRAYER HALL
  // ========================================

  {
    id: "prayer-hall",

    title: "Prayer Hall",

    description:
      "A dedicated environment for prayer and religious learning.",

    category: "Religious",

    image: "/images/facilities/prayer-hall.webp",

    imageAlt: "Madarsa prayer hall illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 6,
  },

  // ========================================
  // 07. COMPUTER LAB
  // ========================================

  {
    id: "computer-lab",

    title: "Computer Lab",

    description:
      "Digital learning and computer education facilities.",

    category: "Academic",

    image: "/images/facilities/computer-lab.webp",

    imageAlt: "Computer lab illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 7,
  },

  // ========================================
  // 08. DRINKING WATER
  // ========================================

  {
    id: "drinking-water",

    title: "Drinking Water",

    description:
      "Drinking water facilities for students and staff.",

    category: "Student Welfare",

    image: "/images/facilities/drinking-water.webp",

    imageAlt: "Drinking water facility illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 8,
  },

  // ========================================
  // 09. MEDICAL SUPPORT
  // ========================================

  {
    id: "medical-support",

    title: "Medical Support",

    description:
      "Student health and medical assistance information.",

    category: "Student Welfare",

    image: "/images/facilities/medical-support.webp",

    imageAlt: "Medical support illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 9,
  },

  // ========================================
  // 10. CAMPUS SECURITY
  // ========================================

  {
    id: "security",

    title: "Campus Security",

    description:
      "Information about campus safety and security arrangements.",

    category: "Campus",

    image: "/images/facilities/security.webp",

    imageAlt: "Campus security illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 10,
  },

  // ========================================
  // 11. SANITATION
  // ========================================

  {
    id: "sanitation",

    title: "Cleanliness & Sanitation",

    description:
      "Campus cleanliness and sanitation facilities.",

    category: "Student Welfare",

    image: "/images/facilities/sanitation.webp",

    imageAlt: "Sanitation facility illustration",

    imageIsIllustration: true,

    isActive: true,

    displayOrder: 11,
  },
];

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default facilities;