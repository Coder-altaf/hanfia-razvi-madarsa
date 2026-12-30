
export const appConfig = {
  name:
    process.env.NEXT_PUBLIC_APP_NAME ||
    "MAKTAB HANFIA RAZWIA",

  urduName: "مکتب حنفیہ رضویہ",

  shortName: "HANFIA RAZWIA",

  description:
    "An institution dedicated to Islamic education, academic excellence and moral development.",

  version: "1.0.0",

  url: process.env.NEXT_PUBLIC_APP_URL || "",

  // =====================================
  // CONTACT INFORMATION
  // =====================================

  contact: {
    phone:
      process.env.NEXT_PUBLIC_CONTACT_PHONE || "",

    email:
      process.env.NEXT_PUBLIC_CONTACT_EMAIL || "",

    address:
      process.env.NEXT_PUBLIC_CONTACT_ADDRESS || "",

    whatsapp:
      process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "",
  },

  // =====================================
  // SOCIAL MEDIA
  // =====================================

  social: {
    facebook:
      process.env.NEXT_PUBLIC_FACEBOOK_URL || "",

    instagram:
      process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",

    youtube:
      process.env.NEXT_PUBLIC_YOUTUBE_URL || "",

    twitter:
      process.env.NEXT_PUBLIC_TWITTER_URL || "",

    linkedin:
      process.env.NEXT_PUBLIC_LINKEDIN_URL || "",

    googleMap:
      process.env.NEXT_PUBLIC_GOOGLE_MAP_URL || "",
  },

  // =====================================
  // BRANDING
  // =====================================

  logo: "/images/logo/madarsa-logo.png",

  // =====================================
  // LANGUAGE
  // =====================================

  defaultLanguage: "en",

} as const;

export default appConfig;
