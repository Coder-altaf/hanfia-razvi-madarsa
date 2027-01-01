// ==========================================
// HERO SECTION DATA
// ==========================================

export const heroData = {
eyebrow: "Welcome to Anjuman Raza e Mustafa Kunjee, Dhanbad",

  heading: "Faith, Knowledge &",

  highlightedHeading: "Character",

  description:
    "Nurturing generations through Islamic and modern education, with a focus on faith, knowledge and noble character.",

  image: "/images/banners/hero-banner.png",

  imageAlt: "Illustrative madarsa campus and students",

  primaryButton: {
    label: "Apply for Admission",
    href: "/admissions/apply",
  },

  secondaryButton: {
    label: "Explore Our Madarsa",
    href: "/about",
  },
};

// ==========================================
// QUICK LINKS DATA
// ==========================================

export const quickLinksData = [
  {
    id: "admission",
    title: "Online Admission",
    description: "Apply for admission",
    href: "/admissions/apply",
    icon: "GraduationCap",
  },
  {
    id: "curriculum",
    title: "Curriculum",
    description: "Explore educational programs",
    href: "/education",
    icon: "BookOpen",
  },
  {
    id: "notices",
    title: "Latest Notices",
    description: "Important announcements",
    href: "/notices",
    icon: "Bell",
  },
  {
    id: "results",
    title: "Exam Results",
    description: "Check examination results",
    href: "/results",
    icon: "ClipboardList",
  },
  {
    id: "admit-card",
    title: "Admit Card",
    description: "Find your admit card",
    href: "/examinations/admit-card",
    icon: "IdCard",
  },
  {
    id: "fees",
    title: "Pay Fees",
    description: "Online demo fee payment",
    href: "/fees/pay",
    icon: "Wallet",
  },
  {
    id: "student-login",
    title: "Student Login",
    description: "Access student portal",
    href: "/login",
    icon: "UserRound",
  },
  {
    id: "donation",
    title: "Donate Now",
    description: "Support our Madarsa",
    href: "/donations",
    icon: "HandHeart",
  },
] as const;

// ==========================================
// CENTRAL HOMEPAGE DATA
// ==========================================

export const homepageData = {
  hero: heroData,
  quickLinks: quickLinksData,
};

export default homepageData;