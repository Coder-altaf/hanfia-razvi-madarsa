"use client";

import type { ReactNode } from "react";
import { Toaster } from "react-hot-toast";

interface AppProviderProps {
  children: ReactNode;
}

export default function AppProvider({
  children,
}: AppProviderProps) {
  return (
    <>
      {children}

      <Toaster
        position="top-right"
        reverseOrder={false}
        gutter={10}
        toastOptions={{
          duration: 4000,

          style: {
            background: "#FFFFFF",
            color: "#1F2937",
            border: "1px solid #E5E7EB",
            borderRadius: "10px",
            padding: "14px 18px",
            fontSize: "14px",
            boxShadow:
              "0 4px 12px rgba(0, 0, 0, 0.08)",
          },

          success: {
            iconTheme: {
              primary: "#16A34A",
              secondary: "#FFFFFF",
            },
          },

          error: {
            duration: 5000,

            iconTheme: {
              primary: "#DC2626",
              secondary: "#FFFFFF",
            },
          },
        }}
      />
    </>
  );
}