// ==========================================
// MANAGEMENT TYPES
// ==========================================

export interface ManagementMember {
  id: string;
  name: string;
  urduName?: string;
  designation: string;
  description: string;
  image?: string;
  isDemoImage?: boolean;
  phone?: string;
  icon: string;
  isActive: boolean;
  displayOrder: number;
}

// ==========================================
// MANAGEMENT PAGE DATA
// ==========================================

export const managementData = {
  hero: {
    title: "Management Committee",

    description:
      "Leadership, responsibility and commitment to education.",
  },

  overview: {
    eyebrow: "Institutional Leadership",

    title: "Our Management Committee",

    description:
      "The management committee supports the educational objectives, administration and development of MAKTAB HANFIA RAZWIA.",
  },

  responsibilities: {
    title: "Committee Responsibilities",

    description:
      "Key areas of institutional management and governance.",

    items: [
      {
        id: "education",
        title: "Educational Planning",
        description:
          "Supporting academic development and educational programs.",
        icon: "BookOpen",
      },

      {
        id: "administration",
        title: "Administration",
        description:
          "Supporting effective institutional administration.",
        icon: "ClipboardList",
      },

      {
        id: "finance",
        title: "Financial Management",
        description:
          "Supporting responsible financial planning and oversight.",
        icon: "Wallet",
      },

      {
        id: "development",
        title: "Institutional Development",
        description:
          "Supporting campus facilities and educational infrastructure.",
        icon: "Building2",
      },

      {
        id: "welfare",
        title: "Student Welfare",
        description:
          "Promoting student welfare and a supportive learning environment.",
        icon: "HandHeart",
      },

      {
        id: "community",
        title: "Community Engagement",
        description:
          "Encouraging positive relationships with parents and the community.",
        icon: "Users",
      },
    ],
  },
};

// ==========================================
// MANAGEMENT COMMITTEE MEMBERS
// ==========================================

export const managementMembers: ManagementMember[] = [
  // ========================================
  // CHAIRMAN
  // ========================================

  {
    id: "chairman",

    name: "Haji Amanullah Rizwi",

    urduName: "حاجی امان اللہ رضوی",

    designation: "Chairman",

    image: "/images/management/haji-amanullah-rizwi.webp",

    isDemoImage: true,

    phone: "+91 79033 30877",

    description:
      "Provides overall institutional leadership, strategic direction and guidance for the development of the madarsa.",

    icon: "Landmark",

    isActive: true,

    displayOrder: 1,
  },

  // ========================================
  // PRESIDENT
  // ========================================

  {
    id: "president",

    name: "Mujibur Rahman Chishti",

    urduName: "مجیب الرحمن چشتی",

    designation: "President (Sadar)",

    image: "/images/management/mujibur-rahman-chishti.webp",

    isDemoImage: true,

    phone: "+91 87099 07554",

    description:
      "Oversees institutional activities, committee decisions and the educational development of the madarsa.",

    icon: "ShieldCheck",

    isActive: true,

    displayOrder: 2,
  },

  // ========================================
  // SECRETARY
  // ========================================

  {
    id: "secretary",

    name: "Haji Munazir Iqbal Rizwi",

    urduName: "حاجی مناظر اقبال رضوی",

    designation: "Secretary",

    image: "/images/management/haji-munazir-iqbal-rizwi.webp",

    isDemoImage: true,

    phone: "+91 79090 48378",

    description:
      "Coordinates administrative activities, official correspondence and committee operations.",

    icon: "ClipboardList",

    isActive: true,

    displayOrder: 3,
  },

  // ========================================
  // TREASURER
  // ========================================

  {
    id: "treasurer",

    name: "MD Maksud Ansari",

    urduName: "محمد مقصود انصاری",

    designation: "Treasurer (Khazanchi)",

    image: "/images/management/md-maksud-ansari.webp",

    isDemoImage: true,

    phone: "+91 90319 09845",

    description:
      "Supports financial management, maintenance of financial records and responsible utilization of institutional funds.",

    icon: "Wallet",

    isActive: true,

    displayOrder: 4,
  },

  // ========================================
  // VICE PRESIDENT
  // ========================================

  {
    id: "vice-president",

    name: "Barkat Ansari",

    urduName: "برکت انصاری",

    designation: "Vice President (Vice Sadar)",

    image: "/images/management/barkat-ansari.webp",

    isDemoImage: true,

    phone: "+91 86038 49598",

    description:
      "Assists the president in institutional leadership, committee coordination and developmental activities.",

    icon: "Users",

    isActive: true,

    displayOrder: 5,
  },

  // ========================================
  // VICE SECRETARY
  // ========================================

  {
    id: "vice-secretary",

    name: "MD Zainul Abedin Ansari",

    urduName: "محمد زین العابدین انصاری",

    designation: "Vice Secretary",

    image: "/images/management/md-zainul-abedin-ansari.webp",

    isDemoImage: true,

    phone: "+91 96319 15053",

    description:
      "Assists the secretary in administrative responsibilities, documentation and committee activities.",

    icon: "FileText",

    isActive: true,

    displayOrder: 6,
  },
];