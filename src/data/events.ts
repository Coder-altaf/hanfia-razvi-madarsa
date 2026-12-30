// ==========================================
// EVENT TYPES
// ==========================================

export type EventStatus =
  | "upcoming"
  | "completed"
  | "cancelled";

export type EventCategory =
  | "Jalsa"
  | "Competition"
  | "Academic Event"
  | "Islamic Program"
  | "Community Event";

export interface MadarsaEvent {
  id: string;
  title: string;
  category: EventCategory;
  description: string;
  content: string[];
  date?: string;
  time?: string;
  venue?: string;
  image?: string;
  gallery?: string[];
  icon: string;
  status: EventStatus;
  isActive: boolean;
  isDemo: boolean;
  displayOrder: number;
}

// ==========================================
// EVENTS PAGE DATA
// ==========================================

export const eventsPageData = {
  hero: {
    title: "Events & Jalsa",

    description:
      "Learning, celebrations and community gatherings at MAKTAB HANFIA RAZWIA.",
  },

  section: {
    title: "Upcoming & Past Events",

    description:
      "Explore institutional programs, educational activities and special gatherings.",
  },
};

// ==========================================
// EVENT RECORDS
// ==========================================

export const events: MadarsaEvent[] = [

  // ========================================
  // 01. ANNUAL JALSA
  // ========================================

  {
    id: "annual-jalsa",

    title: "Annual Jalsa",

    category: "Jalsa",

    description:
      "A sample event entry for the annual institutional Jalsa.",

    content: [
      "This is a sample event entry.",

      "Confirmed program details, guest information, schedule and venue will be published after approval by the institution.",
    ],

    image: "/images/events/annual-jalsa.webp",

    icon: "CalendarDays",

    status: "upcoming",

    isActive: true,

    isDemo: true,

    displayOrder: 1,
  },

  // ========================================
  // 02. QURAN COMPETITION
  // ========================================

  {
    id: "quran-competition",

    title: "Quran Recitation Competition",

    category: "Competition",

    description:
      "A sample educational activity focused on Quran recitation.",

    content: [
      "This is a sample competition entry.",

      "Confirmed participation rules, eligibility and competition details will be published by the madarsa.",
    ],

    image: "/images/events/quran-competition.webp",

    icon: "BookOpen",

    status: "upcoming",

    isActive: true,

    isDemo: true,

    displayOrder: 2,
  },

  // ========================================
  // 03. AWARD CEREMONY
  // ========================================

  {
    id: "award-ceremony",

    title: "Educational Award Ceremony",

    category: "Academic Event",

    description:
      "A sample entry demonstrating how completed academic events will appear.",

    content: [
      "This is a sample past event entry.",

      "Verified event photographs, achievements and related information may be added after the actual event.",
    ],

    image: "/images/events/award-ceremony.webp",

    icon: "Award",

    status: "completed",

    isActive: true,

    isDemo: true,

    displayOrder: 3,
  },

  // ========================================
  // 04. COMMUNITY EVENT
  // ========================================

  {
    id: "community-event",

    title: "Community Gathering",

    category: "Community Event",

    description:
      "A sample community gathering and social awareness program.",

    content: [
      "This is a sample community event.",

      "Confirmed event information will be published by the madarsa.",
    ],

    image: "/images/events/community-event.webp",

    icon: "Users",

    status: "upcoming",

    isActive: true,

    isDemo: true,

    displayOrder: 4,
  },

  // ========================================
  // 05. GIRLS DRAWING ACTIVITY
  // ========================================

  {
    id: "girls-art-activity",

    title: "Girls Creative Drawing Activity",

    category: "Academic Event",

    description:
      "Students showcasing their creativity through colourful drawings and educational artwork.",

    content: [
      "Students displayed their drawings and artwork as part of a creative educational activity.",

      "Creative activities provide opportunities for students to practice observation, imagination and artistic expression.",

      "The photograph has been AI-enhanced from an original image supplied by the madarsa website team.",
    ],

    image: "/images/events/girls-art-activity.webp",

    icon: "BookOpen",

    status: "completed",

    isActive: true,

    isDemo: false,

    displayOrder: 5,
  },

  // ========================================
  // 06. BOYS DRAWING ACTIVITY
  // ========================================

  {
    id: "boys-art-activity",

    title: "Boys Creative Drawing Activity",

    category: "Academic Event",

    description:
      "Young students presenting their drawings and creative learning work.",

    content: [
      "Students presented their artwork featuring different shapes, objects and colours.",

      "Drawing activities encourage creative thinking, observation and practical learning.",

      "The photograph has been AI-enhanced, with visible faces obscured for privacy.",
    ],

    image: "/images/events/boys-art-activity.webp",

    icon: "BookOpen",

    status: "completed",

    isActive: true,

    isDemo: false,

    displayOrder: 6,
  },

  // ========================================
  // 07. GIRLS EDUCATIONAL ACTIVITY
  // ========================================

  {
    id: "girls-learning-activity",

    title: "Girls Educational Activity",

    category: "Academic Event",

    description:
      "Students participating in classroom learning and written educational activities.",

    content: [
      "Students are pictured participating in written learning activities in the madarsa classroom.",

      "Classroom exercises provide opportunities to practice academic skills and develop knowledge.",

      "The photograph is an AI-enhanced version of an original supplied photograph.",
    ],

    image: "/images/events/girls-learning-activity.webp",

    icon: "BookOpen",

    status: "completed",

    isActive: true,

    isDemo: false,

    displayOrder: 7,
  },

  // ========================================
  // 08. BOYS EDUCATIONAL ACTIVITY
  // ========================================

  {
    id: "boys-learning-activity",

    title: "Boys Educational Activity",

    category: "Academic Event",

    description:
      "Students engaged in individual study and written learning activities.",

    content: [
      "Students are pictured completing written educational work in the madarsa learning environment.",

      "Individual study activities provide opportunities to develop concentration and academic understanding.",

      "The original photograph has been AI-enhanced, with visible faces obscured for privacy.",
    ],

    image: "/images/events/boys-learning-activity.webp",

    icon: "BookOpen",

    status: "completed",

    isActive: true,

    isDemo: false,

    displayOrder: 8,
  },
];

// ==========================================
// DEFAULT EXPORT
// ==========================================

export default events;