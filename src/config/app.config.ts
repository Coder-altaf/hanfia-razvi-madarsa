// ==========================================
// APPLICATION CONFIGURATION
// ==========================================

export const appConfig = {
  name:
    process.env.NEXT_PUBLIC_APP_NAME?.trim() ||
    "MAKTAB HANFIA RAZWIA",

  urduName: "مکتب حنفیہ رضویہ",

  shortName: "HANFIA RAZWIA",

  description:
    "An institution dedicated to Islamic education, academic excellence and moral development.",

  version:
    process.env.NEXT_PUBLIC_APP_VERSION?.trim() ||
    "1.0.0",

  url:
    process.env.NEXT_PUBLIC_APP_URL?.trim() ||
    "",

  // ========================================
  // CONTACT INFORMATION
  // ========================================

  contact: {
    phone:
      process.env.NEXT_PUBLIC_CONTACT_PHONE?.trim() ||
      "9835894283",

    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL?.trim() ||
      "maktabhanfiarazwia@gmail.com",

    address:
      process.env.NEXT_PUBLIC_CONTACT_ADDRESS?.trim() ||
      process.env.NEXT_PUBLIC_ADDRESS?.trim() ||
      "Kunji, Telmcho, Dhanbad, Jharkhand - 828305",

    whatsapp:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.trim() ||
      "919835894283",

    officeHours:
      process.env.NEXT_PUBLIC_OFFICE_HOURS?.trim() ||
      "9:00 AM to 5:00 PM",
  },

  // ========================================
  // SOCIAL MEDIA & GOOGLE MAPS
  // ========================================

  social: {
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL?.trim() ||
      "",

    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL?.trim() ||
      "",

    youtube:
      process.env.NEXT_PUBLIC_YOUTUBE_URL?.trim() ||
      "",

    twitter:
      process.env.NEXT_PUBLIC_TWITTER_URL?.trim() ||
      "",

    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL?.trim() ||
      "",

    googleMap:
      process.env.NEXT_PUBLIC_GOOGLE_MAP_URL?.trim() ||
      "https://maps.app.goo.gl/pb7KKoTq94s6VwmN7",

    googleMapEmbed:
      process.env.NEXT_PUBLIC_GOOGLE_MAP_EMBED_URL?.trim() ||
      "https://maps.google.com/maps?q=P6G8%2BQHC%2C%20Kunji%2C%20Jharkhand&z=17&output=embed",
  },

  // ========================================
  // BRANDING
  // ========================================

  logo: "/images/logo/madarsa-logo.png",

  // ========================================
  // LANGUAGE
  // ========================================

  defaultLanguage: "en",

  supportedLanguages: [
    {
      code: "en",
      label: "English",
    },
    {
      code: "hi",
      label: "हिन्दी",
    },
    {
      code: "ur",
      label: "اردو",
    },
  ],

  // ========================================
  // COPYRIGHT
  // ========================================

  copyrightYear:
    process.env.NEXT_PUBLIC_COPYRIGHT_YEAR?.trim() ||
    "2027",

  // ========================================
  // WEBSITE DEVELOPER
  // ========================================

  developer: {
    name:
      process.env.NEXT_PUBLIC_DEVELOPER_NAME?.trim() ||
      "Altaf",

    portfolio:
      process.env.NEXT_PUBLIC_DEVELOPER_PORTFOLIO_URL?.trim() ||
      "https://personal-portfolio-eight-mocha-27.vercel.app/",
  },
} as const;

export default appConfig;