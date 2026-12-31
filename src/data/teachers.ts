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
  image?: string;
  isDemoImage?: boolean;
  phone?: string;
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
      "Meet the dedicated educators and academic leadership of MAKTAB HANFIA RAZWIA.",

    searchPlaceholder:
      "Search by name, designation or subject...",
  },
};

// ==========================================
// TEACHERS & STAFF
// ==========================================

export const teachersStaff: TeacherStaff[] = [
  // ========================================
  // PRINCIPAL
  // ========================================

  {
    id: "principal",

    name: "MD Ishtiaque Alam Markazi",

    urduName: "محمد اشتیاق عالم مرکزی",

    designation: "Principal",

    department: "Administration",

    staffType: "teaching",

    qualification:
      "Hafiz & Qari, Maulana (Alim & Fazil)\nB.Ed., STET, CTET, JTET",

    specialization:
      "Islamic Studies & Educational Leadership",

    experience: null,

    image: "/images/teachers/md-ishtiaque-alam-markazi.webp",

    isDemoImage: true,

    phone: "",

    description:
      "Provides academic leadership and supports the educational development of the institution.",

    icon: "Landmark",

    isActive: true,

    displayOrder: 1,
  },

  // ========================================
  // VICE PRINCIPAL
  // ========================================

  {
    id: "vice-principal",

    name: "MD Hasanul Huda Markazi",

    urduName: "محمد حسن الہدیٰ مرکزی",

    designation: "Vice Principal",

    department: "Administration",

    staffType: "teaching",

    qualification:
      "Qari, Maulana (Alim & Fazil)\nMufti (Takhassus Fil Hadis)",

    specialization:
      "Islamic Studies & Hadith",

    experience: null,

    image: "/images/teachers/md-hasanul-huda-markazi.webp",

    isDemoImage: true,

    phone: "",

    description:
      "Supports academic leadership, educational coordination and student learning.",

    icon: "GraduationCap",

    isActive: true,

    displayOrder: 2,
  },

  // ========================================
  // TEACHER - AFIFA SHABAHAT
  // ========================================

  {
    id: "afifa-shabahat",

    name: "Afifa Shabahat",

    urduName: "عفیفہ شباہت",

    designation: "Teacher",

    department: "Academics",

    staffType: "teaching",

    qualification:
      "Qariya, Alima & Fazila\nGraduation (English Honours)",

    specialization:
      "Islamic Studies & English",

    experience: null,

    image: "/images/teachers/afifa-shabahat.webp",

    isDemoImage: true,

    phone: "",

    description:
      "Dedicated to student education, academic learning and character development.",

    icon: "BookOpen",

    isActive: true,

    displayOrder: 3,
  },

  // ========================================
  // TEACHER - ANISA FATIMA SHAMSHI
  // ========================================

  {
    id: "anisa-fatima-shamshi",

    name: "Anisa Fatima Shamshi",

    urduName: "انیسہ فاطمہ شمسی",

    designation: "Teacher",

    department: "Academics",

    staffType: "teaching",

    qualification:
      "Qariya, Alima & Fazila\nGraduation (Urdu Honours)",

    specialization:
      "Islamic Studies & Urdu",

    experience: null,

    image: "/images/teachers/anisa-fatima-shamshi.webp",

    isDemoImage: true,

    phone: "",

    description:
      "Dedicated to educational learning, language development and student guidance.",

    icon: "BookText",

    isActive: true,

    displayOrder: 4,
  },
];

export default teachersStaff;