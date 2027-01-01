// ==========================================
// NAVIGATION TYPES
// ==========================================

export interface NavigationItem {
  label: string;
  href: string;
  icon?: string;
  children?: NavigationItem[];
}

// ==========================================
// PUBLIC WEBSITE NAVIGATION
// ==========================================

export const publicNavigation: NavigationItem[] = [
  // HOME

  {
    label: "Home",
    href: "/",
  },

  // ABOUT US

  {
    label: "About Us",
    href: "/about",
    children: [
      {
        label: "About Madarsa",
        href: "/about",
      },
      {
        label: "Our History",
        href: "/about/history",
      },
      {
        label: "Founder",
        href: "/about/founder",
      },
    ],
  },

  // MANAGEMENT COMMITTEE

  {
    label: "Committee",
    href: "/about/management",
    icon: "Users",
  },

  // TEACHERS & STAFF

  {
    label: "Teachers",
    href: "/about/teachers",
    icon: "GraduationCap",
  },

  // EDUCATION

  {
    label: "Education",
    href: "/education",
  },

  // ADMISSIONS

  {
    label: "Admissions",
    href: "/admissions",
    children: [
      {
        label: "Admission Overview",
        href: "/admissions",
      },
      {
        label: "Admission Guidelines",
        href: "/admissions/guidelines",
      },
      {
        label: "Apply Online",
        href: "/admissions/apply",
      },
      {
        label: "Track Application",
        href: "/admissions/track",
      },
      {
        label: "Admission Enquiry",
        href: "/admissions/enquiry",
      },
    ],
  },

  // FEES & PAYMENTS

  {
    label: "Fees",
    href: "/fees",
    icon: "Wallet",
    children: [
      {
        label: "Fee Overview",
        href: "/fees",
      },
      {
        label: "Fee Structure",
        href: "/fees/structure",
      },
      {
        label: "Pay Fees",
        href: "/fees/pay",
      },
      {
        label: "Payment History",
        href: "/fees/history",
      },
      {
        label: "Fee Receipt",
        href: "/fees/receipt",
      },
    ],
  },

  // FACILITIES

  {
    label: "Facilities",
    href: "/facilities",
  },

  // EVENTS

  {
    label: "Events",
    href: "/events",
    children: [
      {
        label: "Events & Jalsa",
        href: "/events",
      },
      {
        label: "News & Notices",
        href: "/notices",
      },
    ],
  },

  // GALLERY

  {
    label: "Gallery",
    href: "/gallery/photos",
    children: [
      {
        label: "Photo Gallery",
        href: "/gallery/photos",
      },
      {
        label: "Video Gallery",
        href: "/gallery/videos",
      },
    ],
  },

  // DONATIONS

  {
    label: "Donate",
    href: "/donations",
    icon: "HandHeart",
  },

  // SPONSORSHIP

  {
    label: "Sponsorship",
    href: "/sponsorship",
    icon: "HeartHandshake",
  },

  // CONTACT US

  {
    label: "Contact Us",
    href: "/contact",
  },
];

// ==========================================
// TOP BAR NAVIGATION
// ==========================================

export const topBarNavigation: NavigationItem[] = [
  {
    label: "Notices",
    href: "/notices",
    icon: "Bell",
  },
  {
    label: "Exams",
    href: "/examinations",
    icon: "ClipboardList",
  },
  {
    label: "Results",
    href: "/results",
    icon: "GraduationCap",
  },
  {
    label: "Login",
    href: "/login",
    icon: "LogIn",
  },
];

// ==========================================
// PUBLIC ACTION LINKS
// ==========================================

export const publicActionLinks: NavigationItem[] = [
  {
    label: "Apply for Admission",
    href: "/admissions/apply",
    icon: "GraduationCap",
  },
  {
    label: "Donate Now",
    href: "/donations",
    icon: "HandHeart",
  },
  {
    label: "Student Sponsorship",
    href: "/sponsorship",
    icon: "HeartHandshake",
  },
  {
    label: "Pay Fees",
    href: "/fees/pay",
    icon: "Wallet",
  },
  {
    label: "Student Login",
    href: "/login",
    icon: "LogIn",
  },
];

export default publicNavigation;