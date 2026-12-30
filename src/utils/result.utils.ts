import type { SubjectResult } from "@/types/result";

// ==========================================
// TOTAL MAXIMUM MARKS
// ==========================================

export function getTotalMaximumMarks(
  subjects: SubjectResult[]
): number {

  return subjects.reduce(

    (total, subject) =>
      total + subject.maximumMarks,

    0

  );
}

// ==========================================
// TOTAL OBTAINED MARKS
// ==========================================

export function getTotalObtainedMarks(
  subjects: SubjectResult[]
): number {

  return subjects.reduce(

    (total, subject) =>
      total + subject.obtainedMarks,

    0

  );
}

// ==========================================
// PERCENTAGE
// ==========================================

export function getPercentage(
  subjects: SubjectResult[]
): number {

  const maximum =
    getTotalMaximumMarks(subjects);

  const obtained =
    getTotalObtainedMarks(subjects);

  if (maximum === 0) {
    return 0;
  }

  return Number(

    ((obtained / maximum) * 100).toFixed(2)

  );
}

// ==========================================
// RESULT STATUS
// ==========================================

export function getResultStatus(
  subjects: SubjectResult[]
): "PASS" | "FAIL" {

  const isPassed =
    subjects.length > 0 &&

    subjects.every(

      (subject) =>
        subject.obtainedMarks >=
        subject.passingMarks

    );

  return isPassed ? "PASS" : "FAIL";
}

// ==========================================
// DEMO GRADE CALCULATION
// ==========================================

export function getGrade(
  percentage: number,
  status: "PASS" | "FAIL"
): string {

  if (status === "FAIL") {
    return "F";
  }

  if (percentage >= 90) return "A+";

  if (percentage >= 80) return "A";

  if (percentage >= 70) return "B+";

  if (percentage >= 60) return "B";

  if (percentage >= 50) return "C";

  if (percentage >= 33) return "D";

  return "E";
}