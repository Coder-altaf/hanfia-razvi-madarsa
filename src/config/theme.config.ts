export const themeConfig = {
  colors: {
    primary: "#064E3B",
    primaryDark: "#022C22",
    primaryLight: "#059669",

    secondary: "#C9A227",
    secondaryLight: "#F5E7B8",
    secondaryDark: "#A88620",

    background: "#F8F7F2",
    surface: "#FFFFFF",

    text: {
      primary: "#1F2937",
      secondary: "#64748B",
      muted: "#94A3B8",
      white: "#FFFFFF",
    },

    border: "#E5E7EB",

    status: {
      success: "#16A34A",
      error: "#DC2626",
      warning: "#D97706",
      info: "#2563EB",
    },
  },

  typography: {
    fontFamily: {
      heading: "Georgia, serif",
      body: "Arial, sans-serif",
      urdu: "'Noto Nastaliq Urdu', serif",
    },
  },

  layout: {
    containerWidth: "1280px",
    sidebarWidth: "260px",
    sidebarCollapsedWidth: "72px",
    headerHeight: "76px",
    adminHeaderHeight: "64px",
    sectionSpacing: "80px",
  },

  borderRadius: {
    sm: "6px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    full: "9999px",
  },

  shadow: {
    sm: "0 1px 2px rgba(0, 0, 0, 0.05)",
    md: "0 4px 12px rgba(0, 0, 0, 0.08)",
    lg: "0 10px 30px rgba(0, 0, 0, 0.12)",
  },

  animation: {
    fast: "150ms",
    normal: "300ms",
    slow: "500ms",
  },

  breakpoints: {
    sm: 640,
    md: 768,
    lg: 1024,
    xl: 1280,
    "2xl": 1536,
  },
} as const;

export default themeConfig;