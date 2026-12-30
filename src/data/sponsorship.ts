// ==========================================
// SPONSORSHIP TYPES
// ==========================================

export type SponsorshipCategory =
  | "education"
  | "food"
  | "hostel"
  | "general";

export type SponsorshipDuration =
  | "monthly"
  | "yearly"
  | "one-time";

export interface SponsorshipPlan {
  id: SponsorshipCategory;
  title: string;
  description: string;
  benefits: string[];
}

// ==========================================
// PAGE DATA
// ==========================================

export const sponsorshipPageData = {
  title: "Sponsor a Student",

  description:
    "Support student education, welfare and learning opportunities at MAKTAB HANFIA RAZWIA.",
};

// ==========================================
// SPONSORSHIP PLANS
// ==========================================

export const sponsorshipPlans: SponsorshipPlan[] = [

  {
    id: "education",

    title: "Education Sponsorship",

    description:
      "Support students in continuing their educational journey.",

    benefits: [
      "Educational assistance",
      "Books and study materials",
      "Learning resources",
    ],
  },

  {
    id: "food",

    title: "Food Sponsorship",

    description:
      "Contribute towards student meals and welfare.",

    benefits: [
      "Student meals",
      "Mess assistance",
      "Food support",
    ],
  },

  {
    id: "hostel",

    title: "Hostel Sponsorship",

    description:
      "Support residential facilities and student accommodation.",

    benefits: [
      "Accommodation support",
      "Residential facilities",
      "Essential student needs",
    ],
  },

  {
    id: "general",

    title: "General Sponsorship",

    description:
      "Contribute towards overall student welfare and institutional support.",

    benefits: [
      "Educational welfare",
      "Student assistance",
      "General institutional support",
    ],
  },

];

// ==========================================
// DURATION OPTIONS
// ==========================================

export const sponsorshipDurations = [

  {
    label: "Monthly",
    value: "monthly",
  },

  {
    label: "Yearly",
    value: "yearly",
  },

  {
    label: "One Time",
    value: "one-time",
  },

] as const;

// ==========================================
// SUGGESTED CONTRIBUTION AMOUNTS
// Not official sponsorship fees.
// ==========================================

export const sponsorshipAmounts = [
  500,
  1000,
  2000,
  3000,
  5000,
  10000,
];

// ==========================================
// FAQ
// ==========================================

export const sponsorshipFAQs = [

  {
    id: "faq-01",

    question: "How can I sponsor a student?",

    answer:
      "Select a sponsorship category, enter your proposed contribution and contact the madarsa office.",
  },

  {
    id: "faq-02",

    question: "Can I sponsor more than one student?",

    answer:
      "You may enquire about supporting multiple students. The office will confirm availability and applicable requirements.",
  },

  {
    id: "faq-03",

    question: "Is monthly sponsorship available?",

    answer:
      "You can express a monthly or yearly sponsorship preference. Confirm the arrangements with the madarsa office.",
  },

  {
    id: "faq-04",

    question: "How will I receive a receipt?",

    answer:
      "Contact the madarsa office for an official receipt after your contribution has been received and verified.",
  },

];