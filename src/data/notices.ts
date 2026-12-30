// ==========================================
// NOTICE TYPES
// ==========================================

export type NoticeCategory =
  | "Admission"
  | "Examination"
  | "Event"
  | "Holiday"
  | "General";

// ==========================================
// NOTICE INTERFACE
// ==========================================

export interface Notice {
  id: string;

  title: string;

  description: string;

  category?: NoticeCategory;

  content?: string[];

  publishedDate?: string;

  attachment?: {
    name: string;
    url: string;
  };

  isImportant?: boolean;

  isActive: boolean;

  isDemo: boolean;
}

// ==========================================
// NOTICE DATA
// ==========================================

export const notices: Notice[] = [
  // ========================================
  // ADMISSION NOTICE
  // ========================================

  {
    id: "notice-001",

    title: "Admission Open",

    description:
      "Admissions are open at MAKTAB HANFIA RAZWIA. Parents and guardians are invited to enquire about the admission process.",

    category: "Admission",

    content: [
      "Admissions are open at MAKTAB HANFIA RAZWIA.",

      "Parents and guardians are invited to enquire about available educational programs, course eligibility and admission requirements.",

      "Please visit the madarsa office for detailed admission information and application assistance.",

      "Download the admission notice using the attachment below.",
    ],

    attachment: {
      name: "Admission Open Notice",
      url: "/documents/notices/admission-notice.pdf",
    },

    isImportant: true,

    isActive: true,

    isDemo: false,
  },

  // ========================================
  // EXAMINATION NOTICE
  // ========================================

  {
    id: "notice-002",

    title: "Examination Schedule",

    description:
      "Sample notice for examination-related information.",

    category: "Examination",

    content: [
      "This is a sample examination notice.",

      "The confirmed examination schedule, subjects and important instructions will be published here.",

      "Students should follow official announcements issued by the madarsa.",
    ],

    isImportant: false,

    isActive: true,

    isDemo: true,
  },

  // ========================================
  // JALSA NOTICE
  // ========================================

  {
    id: "notice-003",

    title: "Upcoming Jalsa",

    description:
      "Sample notice for upcoming institutional events.",

    category: "Event",

    content: [
      "This is a sample event notice.",

      "Confirmed information regarding upcoming Jalsa programs, dates and event arrangements will be published here.",
    ],

    isImportant: false,

    isActive: true,

    isDemo: true,
  },
];

export default notices;