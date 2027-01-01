import type { Metadata } from "next";
import type { ReactNode } from "react";

import { Inter, Playfair_Display, Noto_Nastaliq_Urdu } from "next/font/google";

import appConfig from "@/config/app.config";

import { defaultLanguage, getTextDirection } from "@/config/language.config";

import AppProvider from "@/providers/AppProvider";

import "./globals.css";

// ==========================================
// FONT CONFIGURATION
// ==========================================

const inter = Inter({
  subsets: ["latin"],
  variable: "--next-font-body",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--next-font-heading",
  display: "swap",
});

const urdu = Noto_Nastaliq_Urdu({
  subsets: ["arabic"],
  variable: "--next-font-urdu",
  display: "swap",
});

// ==========================================
// GLOBAL SEO METADATA
// ==========================================

export const metadata: Metadata = {
  metadataBase: new URL(appConfig.url || "http://localhost:3000"),

  title: {
    default: appConfig.name,
    template: `%s | ${appConfig.name}`,
  },

  description: appConfig.description,

  applicationName: appConfig.name,

  keywords: [
    "Hanfia Razvi Madarsa",
    "Maktab Hanfia Razwia",
    "Anjuman Raza e Mustafa",
    "Kunjee Dhanbad",
    "Islamic Education",
    "Madarsa",
    "Quran Education",
    "Hifz Quran",
    "Islamic Studies",
    "Madarsa Admission",
  ],

  authors: [
    {
      name: appConfig.name,
    },
  ],

  openGraph: {
    type: "website",
    title: appConfig.name,
    description: appConfig.description,
    siteName: appConfig.name,
  },
};

// ==========================================
// ROOT LAYOUT TYPES
// ==========================================

interface RootLayoutProps {
  children: ReactNode;
}

// ==========================================
// ROOT LAYOUT
// ==========================================

export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang={defaultLanguage}
      dir={getTextDirection(defaultLanguage)}
      data-scroll-behavior="smooth"
    >
      <body
        className={`
          ${inter.variable}
          ${playfair.variable}
          ${urdu.variable}
          antialiased
        `}
      >
        <AppProvider>{children}</AppProvider>
      </body>
    </html>
  );
}
