// ==========================================
// APPLICATION TRACKING TYPES
// ==========================================

export type TrackingStatus =
  | "received"
  | "under-review"
  | "verification-pending"
  | "approved"
  | "rejected";

export type TrackingTimelineStatus =
  | "completed"
  | "current"
  | "pending";

export interface TrackingTimelineItem {
  id: string;
  title: string;
  description: string;
  status: TrackingTimelineStatus;
}

export interface DemoAdmissionTrackingRecord {
  applicationNumber: string;
  studentName: string;
  academicSession: string;
  program: string;
  admissionType: string;
  accommodation: string;
  status: TrackingStatus;
  documentStatus: string;
  paymentStatus: string;
  timeline: TrackingTimelineItem[];
  isDemo: true;
}

// ==========================================
// STATUS LABELS
// ==========================================

export const trackingStatusLabels: Record<
  TrackingStatus,
  string
> = {
  received: "Application Received",
  "under-review": "Under Review",
  "verification-pending": "Verification Pending",
  approved: "Approved",
  rejected: "Rejected",
};

// ==========================================
// DEMO RECORDS
// Never add actual student records here.
// ==========================================

export const demoAdmissionApplications:
  DemoAdmissionTrackingRecord[] = [

  {
    applicationNumber: "HFR-DEMO-2026-0001",

    studentName: "Sample Student",

    academicSession: "2026 - 2027 (Demo)",

    program: "Nazra Quran",

    admissionType: "New Admission",

    accommodation: "Day Scholar",

    status: "under-review",

    documentStatus: "Pending Verification",

    paymentStatus: "Not Collected",

    isDemo: true,

    timeline: [

      {
        id: "received",

        title: "Application Received",

        description:
          "Sample application record created for demonstration.",

        status: "completed",
      },

      {
        id: "review",

        title: "Application Under Review",

        description:
          "Demonstration of institutional application review.",

        status: "current",
      },

      {
        id: "verification",

        title: "Document Verification",

        description:
          "Document verification is pending.",

        status: "pending",
      },

      {
        id: "confirmation",

        title: "Admission Confirmation",

        description:
          "Final admission decision is pending.",

        status: "pending",
      },

    ],
  },

];

// ==========================================
// SEARCH DEMO APPLICATION
// ==========================================

export function findDemoAdmissionApplication(
  applicationNumber: string
) {

  const normalizedNumber =
    applicationNumber.trim().toUpperCase();

  return demoAdmissionApplications.find(
    (application) =>
      application.applicationNumber === normalizedNumber
  ) ?? null;

}