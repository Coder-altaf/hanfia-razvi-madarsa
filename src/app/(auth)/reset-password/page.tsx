import type { Metadata } from "next";
import { Suspense } from "react";

import AuthCard from "@/features/auth/components/AuthCard";
import AuthActionForm from "@/features/auth/components/AuthActionForm";

// ==========================================
// METADATA
// ==========================================

export const metadata: Metadata = {
  title: "Reset Password | MAKTAB HANFIA RAZWIA",

  description: "Reset your madarsa account password.",

  robots: {
    index: false,
    follow: false,
  },
};

// ==========================================
// PAGE PROPS
// ==========================================

interface ResetPasswordPageProps {
  searchParams: Promise<{
    token?: string | string[];
  }>;
}

// ==========================================
// RESET PASSWORD CONTENT
// ==========================================

async function ResetPasswordContent({
  searchParams,
}: ResetPasswordPageProps) {
  const params = await searchParams;

  const hasResetToken =
    typeof params.token === "string" &&
    params.token.trim().length > 0;

  return (
    <AuthActionForm
      mode="reset"
      hasResetToken={hasResetToken}
    />
  );
}

// ==========================================
// LOADING STATE
// ==========================================

function ResetPasswordLoading() {
  return (
    <div
      role="status"
      className="space-y-4"
    >
      <div className="h-10 w-10 animate-pulse rounded-xl bg-primary/10" />

      <div className="h-7 w-48 animate-pulse rounded bg-primary/10" />

      <div className="h-4 w-full animate-pulse rounded bg-gray-100" />

      <div className="h-11 w-full animate-pulse rounded-lg bg-gray-100" />

      <div className="h-11 w-full animate-pulse rounded-lg bg-gray-100" />

      <p className="text-center text-xs text-gray-500">
        Loading password reset form...
      </p>
    </div>
  );
}

// ==========================================
// MAIN PAGE
// ==========================================

export default function ResetPasswordPage({
  searchParams,
}: ResetPasswordPageProps) {
  return (
    <AuthCard>

      <Suspense fallback={<ResetPasswordLoading />}>

        <ResetPasswordContent
          searchParams={searchParams}
        />

      </Suspense>

    </AuthCard>
  );
}