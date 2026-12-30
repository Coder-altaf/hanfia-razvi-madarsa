import type { Metadata } from "next";

import AuthCard from "@/features/auth/components/AuthCard";

import AuthActionForm from "@/features/auth/components/AuthActionForm";

export const metadata: Metadata = {
  title: "Register | MAKTAB HANFIA RAZWIA",

  description:
    "Create your madarsa portal account.",

  robots: {
    index: false,
    follow: false,
  },
};

export default function RegisterPage() {
  return (
    <AuthCard>

      <AuthActionForm mode="register" />

    </AuthCard>
  );
}