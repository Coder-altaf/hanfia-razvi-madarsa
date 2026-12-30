
import type {
  AdmissionApplicationData,
  AdmissionApplicationDocument,
  AdmissionStep,
} from "@/types/admission";

import { admissionData } from "./admissions";

import {
  admissionGuidelinesData,
} from "./admission-guidelines";

// ==========================================
// APPLICATION CONFIGURATION
// ==========================================

export const admissionApplicationConfig = {
  mode: "preview",

  maxDocumentSizeMB: 2,

  onlineSubmissionEnabled: false,

  onlinePaymentEnabled: false,

  photoUploadEnabled: true,
} as const;

// ==========================================
// APPLICATION STEPS
// ==========================================

export const admissionSteps: AdmissionStep[] = [
  {
    id: "student",
    title: "Student Personal Details",
    shortTitle: "Student",
  },
  {
    id: "guardian",
    title: "Parents & Guardian Details",
    shortTitle: "Guardian",
  },
  {
    id: "address",
    title: "Address Details",
    shortTitle: "Address",
  },
  {
    id: "academic",
    title: "Previous Academic Details",
    shortTitle: "Academic",
  },
  {
    id: "course",
    title: "Admission & Course Selection",
    shortTitle: "Course",
  },
  {
    id: "documents",
    title: "Document Selection",
    shortTitle: "Documents",
  },
  {
    id: "fees",
    title: "Admission Fee Information",
    shortTitle: "Fees",
  },
  {
    id: "review",
    title: "Review & Declaration",
    shortTitle: "Review",
  },
];

// ==========================================
// DEFAULT FORM VALUES
// ==========================================

export const initialAdmissionApplication:
  AdmissionApplicationData = {

  // Student

  studentName: "",
  urduName: "",
  dateOfBirth: "",
  gender: "",
  bloodGroup: "",
  nationality: "Indian",
  motherTongue: "",

  // Parents & Guardian

  fatherName: "",
  motherName: "",
  fatherOccupation: "",
  motherOccupation: "",

  guardianName: "",
  relationship: "",
  mobile: "",
  alternateMobile: "",
  whatsapp: "",
  email: "",
  emergencyContact: "",

  // Permanent Address

  houseNumber: "",
  village: "",
  postOffice: "",
  policeStation: "",
  block: "",
  district: "",
  state: "",
  pinCode: "",
  country: "India",

  // Correspondence Address

  sameAsPermanentAddress: true,

  correspondenceAddress: {
    houseNumber: "",
    village: "",
    postOffice: "",
    policeStation: "",
    block: "",
    district: "",
    state: "",
    pinCode: "",
    country: "India",
  },

  // Previous Education

  previousEducationType: "",
  previousInstitution: "",
  previousClass: "",
  qualification: "",
  previousPassingYear: "",
  previousPercentage: "",
  previousRegistrationNumber: "",
  previousQuranEducation: "",

  // Admission

  academicSession:
    admissionData.academicSession || "",

  programId: "",
  admissionType: "",
  admissionClass: "",
  accommodationType: "",
  preferredBatch: "",

  // Additional Information

  specialAssistance: "",

  // Declaration

  consent: false,
  guardianDeclaration: false,
};

// ==========================================
// GENDER OPTIONS
// ==========================================

export const genderOptions = [
  {
    label: "Male",
    value: "male",
  },
  {
    label: "Female",
    value: "female",
  },
];

// ==========================================
// BLOOD GROUP OPTIONS
// ==========================================

export const bloodGroupOptions = [
  "A+",
  "A-",
  "B+",
  "B-",
  "AB+",
  "AB-",
  "O+",
  "O-",
  "Unknown",
].map((item) => ({
  label: item,
  value: item,
}));

// ==========================================
// RELATIONSHIP OPTIONS
// ==========================================

export const relationshipOptions = [
  { label: "Father", value: "father" },
  { label: "Mother", value: "mother" },
  { label: "Brother", value: "brother" },
  { label: "Sister", value: "sister" },
  { label: "Grandparent", value: "grandparent" },
  { label: "Guardian", value: "guardian" },
  { label: "Other", value: "other" },
];

// ==========================================
// MOTHER TONGUE OPTIONS
// ==========================================

export const motherTongueOptions = [
  "Urdu",
  "Hindi",
  "English",
  "Bengali",
  "Maithili",
  "Bhojpuri",
  "Arabic",
  "Other",
].map((item) => ({
  label: item,
  value: item,
}));

// ==========================================
// PREVIOUS EDUCATION OPTIONS
// ==========================================

export const previousEducationOptions = [
  {
    label: "New Student",
    value: "new-student",
  },
  {
    label: "Previous School",
    value: "previous-school",
  },
  {
    label: "Previous Madarsa",
    value: "previous-madarsa",
  },
  {
    label: "Home Education",
    value: "home-education",
  },
];

// ==========================================
// ADMISSION TYPE OPTIONS
// ==========================================

export const admissionTypeOptions = [
  {
    label: "New Admission",
    value: "new",
  },
  {
    label: "Transfer Admission",
    value: "transfer",
  },
  {
    label: "Re-Admission",
    value: "readmission",
  },
];

// ==========================================
// ACCOMMODATION OPTIONS
// ==========================================

export const accommodationOptions = [
  {
    label: "Day Scholar",
    value: "day-scholar",
  },
  {
    label: "Hostel Required",
    value: "hostel",
  },
];

// ==========================================
// ACADEMIC SESSION OPTIONS
// ==========================================

export const academicSessionOptions =
  admissionData.academicSession
    ? [
        {
          label: admissionData.academicSession,
          value: admissionData.academicSession,
        },
      ]
    : [
        {
          label: "2026 - 2027 (Demo)",
          value: "2026-27-demo",
        },
      ];

// ==========================================
// DOCUMENT CONFIGURATION
// ==========================================

const documentTypes = [
  "application/pdf",
  "image/jpeg",
  "image/png",
];

export function createAdmissionDocuments():
  AdmissionApplicationDocument[] {

  return [
    {
      id: "student-photo",

      name: "Student Photograph",

      description:
        "Select a sample passport-size photograph for preview.",

      requirement: "optional",

      acceptedTypes: [
        "image/jpeg",
        "image/png",
      ],

      maxSizeMB: 2,

      file: null,
    },

    ...admissionGuidelinesData.documents.map(
      (document) => ({
        id: document.id,

        name: document.name,

        description: document.description,

        requirement: document.requirement,

        acceptedTypes: [...documentTypes],

        maxSizeMB: 2,

        file: null,
      })
    ),
  ];
}

// ==========================================
// FEE INFORMATION
// ==========================================

export const admissionApplicationFees =
  admissionGuidelinesData.fees;

// ==========================================
// DECLARATION INFORMATION
// ==========================================

export const admissionDeclarations = [
  "The information provided in this application has been reviewed.",

  "Admission is subject to the institution's eligibility requirements and verification.",

  "Applicable fees must be confirmed with the admission office.",

  "This frontend preview does not submit an actual admission application.",
];
