// ==========================================
// ADMISSION GUIDELINES TYPES
// ==========================================

export interface AdmissionDocument {
  id: string;
  name: string;
  description: string;
  requirement: "confirm" | "if-applicable";
}

// ==========================================
// GUIDELINES DATA
// ==========================================

export const admissionGuidelinesData = {

  hero: {
    title: "Admission Guidelines",

    description:
      "Important information and instructions before applying for admission.",
  },

  notice:
    "Please confirm the latest admission requirements, eligibility and applicable fees with the madarsa office before submitting your application.",

  eligibility: [
    {
      id: "course",

      title: "Course Eligibility",

      description:
        "Eligibility depends on the selected educational program.",
    },
    {
      id: "age",

      title: "Age Requirements",

      description:
        "Confirm the applicable age requirements with the admission office.",
    },
    {
      id: "qualification",

      title: "Previous Education",

      description:
        "Previous educational qualifications may be considered according to the selected course.",
    },
    {
      id: "assessment",

      title: "Admission Assessment",

      description:
        "An assessment or interview may be required depending on the program.",
    },
  ],

  documents: [
    {
      id: "student-id",

      name: "Student Identity Document",

      description:
        "Confirm acceptable identity documents with the office.",

      requirement: "confirm",
    },
    {
      id: "birth-certificate",

      name: "Birth Certificate / Age Proof",

      description:
        "Document showing the student's date of birth.",

      requirement: "confirm",
    },
    {
      id: "guardian",

      name: "Parent / Guardian Information",

      description:
        "Guardian identity and contact information.",

      requirement: "confirm",
    },
    {
      id: "address",

      name: "Address Proof",

      description:
        "Residential address document, if requested.",

      requirement: "if-applicable",
    },
    {
      id: "previous-school",

      name: "Previous Educational Records",

      description:
        "Previous school records or marksheet, where applicable.",

      requirement: "if-applicable",
    },
    {
      id: "transfer-certificate",

      name: "Transfer Certificate",

      description:
        "Previous institution's transfer certificate, if required.",

      requirement: "if-applicable",
    },
  ] as AdmissionDocument[],

  fees: [
    {
      id: "registration",

      title: "Registration Fee",

      amount: null as number | null,

      frequency: "One Time",
    },
    {
      id: "admission",

      title: "Admission Fee",

      amount: null as number | null,

      frequency: "One Time",
    },
    {
      id: "tuition",

      title: "Tuition Fee",

      amount: null as number | null,

      frequency: "Contact Office",
    },
    {
      id: "hostel",

      title: "Hostel Fee",

      amount: null as number | null,

      frequency: "If Applicable",
    },
    {
      id: "mess",

      title: "Mess Fee",

      amount: null as number | null,

      frequency: "If Applicable",
    },
  ],

  instructions: [
    "Provide accurate student and guardian information.",

    "Select the appropriate educational program.",

    "Confirm eligibility and document requirements before applying.",

    "Submit only the documents requested by the institution.",

    "Confirm all applicable fees through the madarsa office.",

    "Submission of an application does not guarantee admission.",

    "Admission confirmation is subject to institutional review.",
  ],

  faqs: [
    {
      id: "faq-01",

      question: "How can I apply for admission?",

      answer:
        "Visit the Apply Online page or contact the madarsa office for assistance with the application process.",
    },
    {
      id: "faq-02",

      question: "What documents are required?",

      answer:
        "Document requirements depend on the selected program. Please confirm the final checklist with the admission office.",
    },
    {
      id: "faq-03",

      question: "What is the admission fee?",

      answer:
        "Please contact the madarsa office for the confirmed admission fee and other applicable charges.",
    },
    {
      id: "faq-04",

      question: "Is hostel accommodation available?",

      answer:
        "Please enquire with the madarsa office about hostel availability and eligibility.",
    },
    {
      id: "faq-05",

      question: "Does applying guarantee admission?",

      answer:
        "No. Admission is confirmed only after the institution completes the required review and approval process.",
    },
    {
      id: "faq-06",

      question: "How can I get admission assistance?",

      answer:
        "Submit an enquiry through the Admission Enquiry page or contact the madarsa office.",
    },
  ],
};