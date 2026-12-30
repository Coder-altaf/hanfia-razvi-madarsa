export type LanguageCode = "en" | "hi" | "ur";

export type TextDirection = "ltr" | "rtl";

export interface Language {
  code: LanguageCode;
  name: string;
  nativeName: string;
  direction: TextDirection;
  locale: string;
}

export const supportedLanguages: Language[] = [
  {
    code: "en",
    name: "English",
    nativeName: "English",
    direction: "ltr",
    locale: "en-IN",
  },
  {
    code: "hi",
    name: "Hindi",
    nativeName: "हिन्दी",
    direction: "ltr",
    locale: "hi-IN",
  },
  {
    code: "ur",
    name: "Urdu",
    nativeName: "اردو",
    direction: "rtl",
    locale: "ur-IN",
  },
];

const envLanguage = process.env.NEXT_PUBLIC_DEFAULT_LANGUAGE;

export const defaultLanguage: LanguageCode =
  envLanguage === "hi" || envLanguage === "ur"
    ? envLanguage
    : "en";

export const languageConfig = {
  defaultLanguage,
  fallbackLanguage: "en" as LanguageCode,
  supportedLanguages,
  storageKey: "hanfia_language",
  cookieName: "hanfia_language",
} as const;

// Get language information
export const getLanguage = (code: string): Language => {
  return (
    supportedLanguages.find((language) => language.code === code) ||
    supportedLanguages[0]
  );
};

// Check supported language
export const isSupportedLanguage = (
  code: string
): code is LanguageCode => {
  return supportedLanguages.some(
    (language) => language.code === code
  );
};

// Get text direction
export const getTextDirection = (
  code: LanguageCode
): TextDirection => {
  return getLanguage(code).direction;
};

export default languageConfig;