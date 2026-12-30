// ==========================================
// ADMISSION ENQUIRY TYPES
// ==========================================

export interface AdmissionEnquiryData {
  studentName: string;
  guardianName: string;
  mobile: string;
  email: string;
  programId: string;
  enquiryType: string;
  message: string;
  consent: boolean;
}