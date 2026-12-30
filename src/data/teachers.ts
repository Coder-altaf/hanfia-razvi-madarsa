// ==========================================
// STAFF TYPES
// ==========================================

export type StaffType =
  | "teaching"
  | "non-teaching";

export interface TeacherStaff {
  id: string;
  name: string;
  urduName?: string;
  designation: string;
  department: string;
  staffType: StaffType;
  qualification: string;
  specialization: string;
  experience: number | null;
  description: string;
  icon: string;
  isActive: boolean;
  displayOrder: number;
}

// ==========================================
// TEACHERS PAGE DATA
// ==========================================

export const teachersPageData = {
  hero: {
    title: "Teachers & Staff",

    description:
      "Dedicated to education, learning and character development.",
  },

  directory: {
    title: "Our Educators & Staff",

    description:
      "Explore the teaching and administrative roles at MAKTAB HANFIA RAZWIA.",

    searchPlaceholder:
      "Search by name, designation or subject...",
  },
};

// ==========================================
// SAMPLE STAFF ROLES
// Replace with verified staff information
// ==========================================

export const teachersStaff: TeacherStaff[] = [
  {
    id: "principal",
    name: "",
    urduName: "",
    designation: "Principal",
    department: "Administration",
    staffType: "teaching",
    qualification: "",
    specialization: "Educational Leadership",
    experience: null,
    description:
      "Academic leadership and institutional guidance.",
    icon: "Landmark",
    isActive: true,
    displayOrder: 1,
  },

  {
    id: "quran-teacher",
    name: "",
    urduName: "",
    designation: "Quran Teacher",
    department: "Islamic Education",
    staffType: "teaching",
    qualification: "",
    specialization: "Quran & Tajweed",
    experience: null,
    description:
      "Quranic learning and correct recitation.",
    icon: "BookOpen",
    isActive: true,
    displayOrder: 2,
  },

  {
    id: "hifz-teacher",
    name: "",
    urduName: "",
    designation: "Hifz Teacher",
    department: "Islamic Education",
    staffType: "teaching",
    qualification: "",
    specialization: "Hifz-e-Quran",
    experience: null,
    description:
      "Supporting Quran memorization and revision.",
    icon: "BookMarked",
    isActive: true,
    displayOrder: 3,
  },

  {
    id: "arabic-teacher",
    name: "",
    urduName: "",
    designation: "Arabic Teacher",
    department: "Islamic Education",
    staffType: "teaching",
    qualification: "",
    specialization: "Arabic Language",
    experience: null,
    description:
      "Arabic language learning and understanding.",
    icon: "Languages",
    isActive: true,
    displayOrder: 4,
  },

  {
    id: "urdu-teacher",
    name: "",
    urduName: "",
    designation: "Urdu Teacher",
    department: "Academics",
    staffType: "teaching",
    qualification: "",
    specialization: "Urdu Language",
    experience: null,
    description:
      "Urdu reading, writing and language development.",
    icon: "BookText",
    isActive: true,
    displayOrder: 5,
  },

  {
    id: "academic-teacher",
    name: "",
    designation: "Academic Teacher",
    department: "Academics",
    staffType: "teaching",
    qualification: "",
    specialization: "General Education",
    experience: null,
    description:
      "Supporting academic learning and development.",
    icon: "GraduationCap",
    isActive: true,
    displayOrder: 6,
  },

  {
    id: "office-staff",
    name: "",
    designation: "Office Staff",
    department: "Administration",
    staffType: "non-teaching",
    qualification: "",
    specialization: "Office Administration",
    experience: null,
    description:
      "Administrative support and institutional records.",
    icon: "ClipboardList",
    isActive: true,
    displayOrder: 7,
  },

  {
    id: "support-staff",
    name: "",
    designation: "Support Staff",
    department: "Support Staff",
    staffType: "non-teaching",
    qualification: "",
    specialization: "Campus Support",
    experience: null,
    description:
      "Supporting daily campus operations.",
    icon: "HandHeart",
    isActive: true,
    displayOrder: 8,
  },
];