// ==========================================
// ADMISSION CONFIGURATION
// ==========================================

export const admissionData = {

  status: "open" as "open" | "closed",

  academicSession: "",

  applicationStartDate: "",

  applicationEndDate: "",

  hero: {
    title: "Begin Your Educational Journey",

    description:
      "Admissions are open at MAKTAB HANFIA RAZWIA. Explore our educational programs and admission process.",
  },

  introduction: {
    title: "Admission Overview",

    description:
      "Parents and guardians are invited to explore educational opportunities at MAKTAB HANFIA RAZWIA and contact the madarsa office for admission guidance.",
  },

  summary: [
    {
      id: "application",
      title: "Application Mode",
      value: "Office / Online Enquiry",
      icon: "FilePenLine",
    },
    {
      id: "education",
      title: "Educational Programs",
      value: "Explore Available Courses",
      icon: "BookOpen",
      href: "/education",
    },
    {
      id: "assistance",
      title: "Admission Assistance",
      value: "Contact Madarsa Office",
      icon: "Headset",
      href: "/contact",
    },
  ],

  importantDates: [
    {
      label: "Application Start Date",
      value: "",
    },
    {
      label: "Application Last Date",
      value: "",
    },
    {
      label: "Admission Test",
      value: "",
    },
    {
      label: "Academic Session Begins",
      value: "",
    },
  ],

  process: [
    {
      id: 1,
      title: "Explore Programs",
      description:
        "Review educational programs and select a suitable course.",
      icon: "BookOpen",
    },
    {
      id: 2,
      title: "Check Eligibility",
      description:
        "Confirm course requirements and admission guidelines.",
      icon: "UserCheck",
    },
    {
      id: 3,
      title: "Submit Application",
      description:
        "Complete the admission application using the available registration process.",
      icon: "FilePenLine",
    },
    {
      id: 4,
      title: "Document Verification",
      description:
        "Provide the required documents for verification.",
      icon: "ClipboardCheck",
    },
    {
      id: 5,
      title: "Admission Confirmation",
      description:
        "Receive confirmation after the institution completes its admission review.",
      icon: "GraduationCap",
    },
  ],

  documents: [
    {
      id: "admission-notice",
      title: "Admission Open Notice",
      description: "Admission announcement PDF",
      url: "/documents/notices/admission-notice.pdf",
    },
  ],

  cta: {
    title: "Need Admission Assistance?",

    description:
      "Contact the madarsa office for guidance regarding courses, eligibility and application requirements.",
  },
};