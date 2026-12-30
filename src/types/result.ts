// ==========================================
// SUBJECT RESULT
// ==========================================

export interface SubjectResult {
  id: string;

  subject: string;

  maximumMarks: number;

  passingMarks: number;

  obtainedMarks: number;
}

// ==========================================
// STUDENT RESULT
// ==========================================

export interface StudentResult {
  id: string;

  studentName: string;

  guardianName: string;

  rollNumber: string;

  registrationNumber: string;

  academicSession: string;

  examinationId: string;

  className: string;

  subjects: SubjectResult[];

  publishedDate?: string;

  isPublished: boolean;

  isDemo: boolean;
}

// ==========================================
// RESULT SEARCH
// ==========================================

export interface ResultSearchData {
  session: string;

  examination: string;

  rollNumber: string;

  registrationNumber: string;
}