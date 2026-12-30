import type { Metadata } from "next";

import AuthCard from "@/features/auth/components/AuthCard";

import AuthActionForm from "@/features/auth/components/AuthActionForm";

export const metadata: Metadata = {
  title: "Forgot Password",

  description:
    "Request a password reset link.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function ForgotPasswordPage() {
  return (
    <AuthCard>

      <AuthActionForm mode="forgot" />

    </AuthCard>
  );
}