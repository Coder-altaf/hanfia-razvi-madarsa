import type { StudentResult } from "@/types/result";

import {
  examSessions,
  examTypes,
} from "@/data/examinations";

// ==========================================
// ACADEMIC SESSIONS
// ==========================================

export const academicSessions = examSessions;

// ==========================================
// EXAMINATION TERMS
// CENTRAL DATA SOURCE
// ==========================================

export const examinations = examTypes.map((exam) => ({
  id: exam.id,

  title: exam.label,
}));

// ==========================================
// DEMO STUDENT RESULTS
// Never store actual student results here.
// ==========================================

export const studentResults: StudentResult[] = [
  {
    id: "demo-result-001",

    studentName: "Sample Student",

    guardianName: "Sample Guardian",

    rollNumber: "DEMO-001",

    registrationNumber: "DEMO-REG-001",

    academicSession: "2026-27",

    examinationId: "annual",

    className: "Nazra Quran - Demo",

    subjects: [
      {
        id: "quran",

        subject: "Quran",

        maximumMarks: 100,

        passingMarks: 33,

        obtainedMarks: 92,
      },

      {
        id: "tajweed",

        subject: "Tajweed",

        maximumMarks: 100,

        passingMarks: 33,

        obtainedMarks: 86,
      },

      {
        id: "urdu",

        subject: "Urdu",

        maximumMarks: 100,

        passingMarks: 33,

        obtainedMarks: 89,
      },

      {
        id: "islamic-studies",

        subject: "Islamic Studies",

        maximumMarks: 100,

        passingMarks: 33,

        obtainedMarks: 91,
      },

      {
        id: "arabic",

        subject: "Arabic",

        maximumMarks: 100,

        passingMarks: 33,

        obtainedMarks: 85,
      },
    ],

    isPublished: true,

    isDemo: true,
  },
];