// ==========================================
// EXAMINATION TYPES
// ==========================================

export interface ExamScheduleItem {
  id: string;
  examinationId: string;
  className: string;
  subject: string;
  date: string;
  time: string;
  duration: string;
}

export interface AdmitCard {
  id: string;
  studentName: string;
  guardianName: string;
  rollNumber: string;
  registrationNumber: string;
  className: string;
  academicSession: string;
  examinationId: string;
  examination: string;
  center: string;
  isDemo: boolean;
}

// ==========================================
// ACADEMIC SESSIONS
// ==========================================

export const examSessions = [
  {
    id: "2026-27",
    label: "2026 - 2027 (Demo)",
  },
];

// ==========================================
// EXAMINATION TERMS
// ==========================================

export const examTypes = [
  {
    id: "term-1",
    label: "Term 1 Examination",
  },

  {
    id: "half-yearly",
    label: "Term 2 - Half Yearly Examination",
  },

  {
    id: "term-3",
    label: "Term 3 Examination",
  },

  {
    id: "annual",
    label: "Term 4 - Final Examination",
  },
];

// ==========================================
// EXAMINATION QUICK LINKS
// ==========================================

export const examQuickLinks = [
  {
    id: "schedule",
    title: "Exam Schedule",
    description:
      "View term-wise and subject-wise examination dates.",
    href: "/examinations/schedule",
    icon: "CalendarDays",
  },

  {
    id: "admit-card",
    title: "Download Admit Card",
    description:
      "Search and print examination admit card.",
    href: "/examinations/admit-card",
    icon: "IdCard",
  },

  {
    id: "results",
    title: "Examination Results",
    description:
      "View term-wise results and subject-wise marksheet.",
    href: "/results",
    icon: "ClipboardList",
  },

  {
    id: "guidelines",
    title: "Exam Guidelines",
    description:
      "Read important examination instructions.",
    href: "/examinations/guidelines",
    icon: "BookOpen",
  },
];

// ==========================================
// SAMPLE EXAM SCHEDULE
// TERM 4 - FINAL EXAMINATION
// ==========================================

export const examSchedule: ExamScheduleItem[] = [
  {
    id: "exam-001",
    examinationId: "annual",
    className: "Nazra Quran - Demo",
    subject: "Quran",
    date: "2027-02-01",
    time: "10:00 AM - 12:00 PM",
    duration: "2 Hours",
  },

  {
    id: "exam-002",
    examinationId: "annual",
    className: "Nazra Quran - Demo",
    subject: "Tajweed",
    date: "2027-02-02",
    time: "10:00 AM - 12:00 PM",
    duration: "2 Hours",
  },

  {
    id: "exam-003",
    examinationId: "annual",
    className: "Nazra Quran - Demo",
    subject: "Urdu",
    date: "2027-02-03",
    time: "10:00 AM - 12:00 PM",
    duration: "2 Hours",
  },

  {
    id: "exam-004",
    examinationId: "annual",
    className: "Nazra Quran - Demo",
    subject: "Islamic Studies",
    date: "2027-02-04",
    time: "10:00 AM - 12:00 PM",
    duration: "2 Hours",
  },

  {
    id: "exam-005",
    examinationId: "annual",
    className: "Nazra Quran - Demo",
    subject: "Arabic",
    date: "2027-02-05",
    time: "10:00 AM - 12:00 PM",
    duration: "2 Hours",
  },
];

// ==========================================
// DEMO ADMIT CARDS
// ==========================================

export const admitCards: AdmitCard[] = [
  {
    id: "admit-001",

    studentName: "Sample Student",

    guardianName: "Sample Guardian",

    rollNumber: "DEMO-001",

    registrationNumber: "DEMO-REG-001",

    className: "Nazra Quran - Demo",

    academicSession: "2026-27",

    examinationId: "annual",

    examination: "Term 4 - Final Examination",

    center: "MAKTAB HANFIA RAZWIA",

    isDemo: true,
  },
];

// ==========================================
// EXAM GUIDELINES
// ==========================================

export const examGuidelines = [
  "Carry your valid examination admit card.",

  "Follow the examination reporting time.",

  "Wear the prescribed institutional uniform.",

  "Bring the necessary stationery.",

  "Maintain discipline inside the examination hall.",

  "Mobile phones and unauthorized electronic devices are not permitted.",

  "Follow all instructions issued by the examination invigilator.",

  "Verify the official examination schedule before attending.",

  "Select the correct examination term when searching for admit cards or results.",

  "Contact the madarsa office regarding any examination-related issue.",
];