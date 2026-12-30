
// ==========================================
// EXISTING ADMISSION FORM TYPES
// ==========================================

export interface AdmissionFormData {
  // Student Details

  studentName: string;
  urduName: string;
  dateOfBirth: string;
  gender: string;
  programId: string;

  // Guardian Details

  guardianName: string;
  relationship: string;
  mobile: string;
  alternateMobile: string;
  email: string;

  // Address Details

  village: string;
  postOffice: string;
  policeStation: string;
  district: string;
  state: string;
  pinCode: string;

  // Academic Details

  previousInstitution: string;
  previousClass: string;
  qualification: string;

  // Confirmation

  consent: boolean;
}

// ==========================================
// ADDITIONAL ADMISSION TYPES
// ==========================================

export type AdmissionType =
  | ""
  | "new"
  | "transfer"
  | "readmission";

export type AccommodationType =
  | ""
  | "day-scholar"
  | "hostel";

export type PreviousEducationType =
  | ""
  | "new-student"
  | "previous-school"
  | "previous-madarsa"
  | "home-education";

// ==========================================
// CORRESPONDENCE ADDRESS
// ==========================================

export interface CorrespondenceAddress {
  houseNumber: string;
  village: string;
  postOffice: string;
  policeStation: string;
  block: string;
  district: string;
  state: string;
  pinCode: string;
  country: string;
}

// ==========================================
// COMPLETE ADMISSION APPLICATION
// ==========================================

export interface AdmissionApplicationData
  extends AdmissionFormData {

  // Additional Student Details

  bloodGroup: string;
  nationality: string;
  motherTongue: string;

  // Parents Details

  fatherName: string;
  motherName: string;
  fatherOccupation: string;
  motherOccupation: string;
  whatsapp: string;
  emergencyContact: string;

  // Permanent Address

  houseNumber: string;
  block: string;
  country: string;

  // Correspondence Address

  sameAsPermanentAddress: boolean;

  correspondenceAddress: CorrespondenceAddress;

  // Additional Academic Details

  previousEducationType: PreviousEducationType;
  previousPassingYear: string;
  previousPercentage: string;
  previousRegistrationNumber: string;
  previousQuranEducation: string;

  // Admission Information

  academicSession: string;
  admissionType: AdmissionType;
  admissionClass: string;
  accommodationType: AccommodationType;
  preferredBatch: string;

  // Additional Information

  specialAssistance: string;

  // Declaration

  guardianDeclaration: boolean;
}

// ==========================================
// EXISTING DOCUMENT TYPES
// ==========================================

export interface AdmissionDocumentSelection {
  id: string;
  name: string;
  file: File | null;
}

// ==========================================
// EXTENDED DOCUMENT TYPES
// ==========================================

export type AdmissionDocumentRequirement =
  | "confirm"
  | "if-applicable"
  | "optional";

export interface AdmissionApplicationDocument
  extends AdmissionDocumentSelection {

  description: string;

  requirement: AdmissionDocumentRequirement;

  acceptedTypes: string[];

  maxSizeMB: number;
}

// ==========================================
// FORM STEPS
// ==========================================

export type AdmissionStepId =
  | "student"
  | "guardian"
  | "address"
  | "academic"
  | "course"
  | "documents"
  | "fees"
  | "review";

export interface AdmissionStep {
  id: AdmissionStepId;
  title: string;
  shortTitle: string;
}

// ==========================================
// VALIDATION ERRORS
// ==========================================

export type AdmissionFieldErrors =
  Record<string, string>;

// ==========================================
// FUTURE APPLICATION STATUS
// ==========================================

export type AdmissionApplicationStatus =
  | "draft"
  | "submitted"
  | "under-review"
  | "documents-required"
  | "approved"
  | "rejected"
  | "admitted";

// ==========================================
// FUTURE PAYMENT STATUS
// ==========================================

export type AdmissionPaymentStatus =
  | "not-configured"
  | "pending"
  | "paid"
  | "failed"
  | "refunded";

// ==========================================
// FUTURE BACKEND APPLICATION RECORD
// ==========================================

export interface AdmissionApplicationRecord {
  id: string;

  applicationNumber: string;

  studentName: string;

  programId: string;

  academicSession: string;

  status: AdmissionApplicationStatus;

  paymentStatus: AdmissionPaymentStatus;

  submittedAt?: string;

  updatedAt?: string;
}
