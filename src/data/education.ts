// ==========================================
// EDUCATION TYPES
// ==========================================

export type ProgramCategory =
  | "Islamic Education"
  | "Language"
  | "Academic Education";

export interface EducationProgram {
  id: string;
  title: string;
  urduTitle?: string;
  category: ProgramCategory;
  description: string;
  duration: string;
  eligibility: string;
  icon: string;
  subjects: string[];
  admissionOpen: boolean;
  isActive: boolean;
  displayOrder: number;
}

// ==========================================
// EDUCATION PAGE DATA
// ==========================================

export const educationData = {
  hero: {
    title: "Educational Programs",

    description:
      "Islamic knowledge, academic learning and character development.",
  },

  programs: {
    eyebrow: "Our Education",

    title: "Explore Our Programs",

    description:
      "An educational approach focused on Islamic values, knowledge and personal development.",
  },

  approaches: [
    {
      id: "faith",
      title: "Faith-Based Learning",
      description:
        "Encouraging education rooted in Islamic understanding and values.",
      icon: "BookOpen",
    },
    {
      id: "discipline",
      title: "Discipline & Character",
      description:
        "Promoting responsibility, respect and moral development.",
      icon: "ShieldCheck",
    },
    {
      id: "learning",
      title: "Academic Development",
      description:
        "Supporting knowledge, curiosity and continuous learning.",
      icon: "GraduationCap",
    },
    {
      id: "support",
      title: "Student Guidance",
      description:
        "Encouraging students through educational guidance and support.",
      icon: "HandHeart",
    },
  ],
};

// ==========================================
// EDUCATIONAL PROGRAMS
// ==========================================

export const educationPrograms: EducationProgram[] = [
  // ========================================
  // NAZRA QURAN
  // ========================================

  {
    id: "nazra-quran",

    title: "Nazra Quran",

    urduTitle: "ناظرہ قرآن",

    category: "Islamic Education",

    description:
      "Learning to read the Holy Quran with correct pronunciation and basic recitation rules.",

    duration: "",

    eligibility: "",

    icon: "BookOpen",

    subjects: [
      "Basic Quran Reading",
      "Arabic Letters",
      "Pronunciation",
      "Basic Tajweed",
    ],

    admissionOpen: false,

    isActive: true,

    displayOrder: 1,
  },

  // ========================================
  // HIFZ-E-QURAN
  // ========================================

  {
    id: "hifz-e-quran",

    title: "Hifz-e-Quran",

    urduTitle: "حفظ قرآن",

    category: "Islamic Education",

    description:
      "Structured Quran memorization through regular lessons, practice and revision.",

    duration: "",

    eligibility: "",

    icon: "BookMarked",

    subjects: [
      "Quran Memorization",
      "Daily Revision",
      "Recitation Practice",
      "Tajweed",
    ],

    admissionOpen: false,

    isActive: true,

    displayOrder: 2,
  },

  // ========================================
  // DAR S-E-NIZAMI
  // ========================================

  {
    id: "dars-e-nizami",

    title: "Dars-e-Nizami (Alim, Alima, Fazil & Fazila)",

    urduTitle: "درس نظامی (عالم، عالمہ، فاضل و فاضلہ)",

    category: "Islamic Education",

    description:
      "A traditional Islamic educational program focused on religious scholarship and advanced Islamic studies for students pursuing Alim, Alima, Fazil and Fazila education.",

    duration: "",

    eligibility: "",

    icon: "GraduationCap",

    subjects: [],

    admissionOpen: false,

    isActive: true,

    displayOrder: 3,
  },

  // ========================================
  // TAJWEED
  // ========================================

  {
    id: "tajweed",

    title: "Tajweed",

    urduTitle: "تجوید",

    category: "Islamic Education",

    description:
      "Understanding the rules of Quran recitation and developing correct pronunciation.",

    duration: "",

    eligibility: "",

    icon: "BookText",

    subjects: [
      "Makharij",
      "Pronunciation",
      "Tajweed Rules",
      "Recitation Practice",
    ],

    admissionOpen: false,

    isActive: true,

    displayOrder: 4,
  },

  // ========================================
  // DINI TALEEM
  // ========================================

  {
    id: "dini-taleem",

    title: "Dini Taleem",

    urduTitle: "دینی تعلیم",

    category: "Islamic Education",

    description:
      "Learning Islamic principles, religious knowledge and moral values.",

    duration: "",

    eligibility: "",

    icon: "Landmark",

    subjects: [
      "Islamic Studies",
      "Basic Fiqh",
      "Seerah",
      "Islamic Manners",
    ],

    admissionOpen: false,

    isActive: true,

    displayOrder: 5,
  },

  // ========================================
  // URDU LANGUAGE
  // ========================================

  {
    id: "urdu-language",

    title: "Urdu Language",

    urduTitle: "اردو زبان",

    category: "Language",

    description:
      "Developing Urdu reading, writing, grammar and communication skills.",

    duration: "",

    eligibility: "",

    icon: "Languages",

    subjects: [
      "Urdu Reading",
      "Urdu Writing",
      "Grammar",
      "Comprehension",
    ],

    admissionOpen: false,

    isActive: true,

    displayOrder: 6,
  },

  // ========================================
  // ARABIC LANGUAGE
  // ========================================

  {
    id: "arabic-language",

    title: "Arabic Language",

    urduTitle: "عربی زبان",

    category: "Language",

    description:
      "Developing Arabic language understanding, reading and grammar skills.",

    duration: "",

    eligibility: "",

    icon: "Languages",

    subjects: [
      "Arabic Reading",
      "Vocabulary",
      "Grammar",
      "Comprehension",
    ],

    admissionOpen: false,

    isActive: true,

    displayOrder: 7,
  },

  // ========================================
  // MODERN EDUCATION
  // ========================================

  {
    id: "modern-education",

    title: "Modern Education",

    category: "Academic Education",

    description:
      "Supporting general academic learning alongside Islamic education.",

    duration: "",

    eligibility: "",

    icon: "GraduationCap",

    subjects: [
      "English",
      "Mathematics",
      "General Knowledge",
      "Basic Science",
    ],

    admissionOpen: false,

    isActive: true,

    displayOrder: 8,
  },
];