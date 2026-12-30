"use client";

import {
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  UserRoundPlus,
  KeyRound,
  ShieldCheck,
  Eye,
  EyeOff,
  LoaderCircle,
  ArrowLeft,
  ArrowRight,
  Info,
  CircleCheck,
} from "lucide-react";

import {
  registerDemoUser,
  requestDemoPasswordReset,
  resetDemoPassword,
} from "../lib/demo-auth";

// ==========================================
// TYPES
// ==========================================

type AuthMode =
  | "register"
  | "forgot"
  | "reset";

interface AuthActionFormProps {
  mode: AuthMode;
  resetToken?: string;
  hasResetToken?: boolean;
}

// ==========================================
// PAGE CONFIGURATION
// ==========================================

const authConfig = {

  register: {

    title: "Create Account",

    description:
      "Create your local madarsa demo account.",

    button: "Create Account",

    icon: UserRoundPlus,

  },

  forgot: {

    title: "Forgot Password?",

    description:
      "Enter your registered email or username.",

    button: "Continue to Demo Reset",

    icon: KeyRound,

  },

  reset: {

    title: "Reset Password",

    description:
      "Create a new password for your demo account.",

    button: "Reset Password",

    icon: ShieldCheck,

  },

};

// ==========================================
// COMMON INPUT STYLE
// ==========================================

const inputClass = `
  h-11 w-full rounded-lg
  border border-border bg-surface
  px-3 text-sm outline-none transition
  focus:border-primary
  focus:ring-2 focus:ring-primary/10
  disabled:opacity-60
`;

// ==========================================
// REUSABLE FORM FIELD
// ==========================================

function AuthField({
  label,
  htmlFor,
  children,
}: {
  label: string;
  htmlFor: string;
  children: ReactNode;
}) {

  return (
    <div>

      <label
        htmlFor={htmlFor}
        className="mb-1.5 block text-sm font-medium text-primary"
      >

        {label}

      </label>

      {children}

    </div>
  );

}

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function AuthActionForm({
  mode,
  resetToken = "",
}: AuthActionFormProps) {

  const router = useRouter();

  const config = authConfig[mode];

  const Icon = config.icon;

  const isRegister = mode === "register";

  const isForgot = mode === "forgot";

  const isReset = mode === "reset";

  // ========================================
  // FORM STATES
  // ========================================

  const [form, setForm] = useState({

    name: "",

    username: "",

    email: "",

    phone: "",

    password: "",

    confirmPassword: "",

  });

  const [showPassword, setShowPassword] =
    useState(false);

  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [error, setError] =
    useState("");

  const [success, setSuccess] =
    useState("");

  // ========================================
  // UPDATE FIELD
  // ========================================

  const updateField = (
    field: keyof typeof form,
    value: string
  ) => {

    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");

  };

  // ========================================
  // FORM SUBMISSION
  // ========================================

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    if (loading) return;

    setError("");

    setSuccess("");

    // Password Validation

    if (!isForgot) {

      if (form.password.length < 8) {

        setError(
          "Password must contain at least 8 characters."
        );

        return;

      }

      if (form.password !== form.confirmPassword) {

        setError(
          "Password and confirm password do not match."
        );

        return;

      }

    }

    setLoading(true);

    try {

      // ==================================
      // REGISTRATION
      // ==================================

      if (isRegister) {

        await registerDemoUser({

          name: form.name,

          username: form.username,

          email: form.email,

          mobile: form.phone,

          password: form.password,

        });

        setForm((previous) => ({
          ...previous,
          password: "",
          confirmPassword: "",
        }));

        setSuccess(
          "Demo account created successfully. You can now sign in."
        );

      }

      // ==================================
      // FORGOT PASSWORD
      // ==================================

      if (isForgot) {

        if (!form.email.trim()) {

          throw new Error(
            "Please enter registered email or username."
          );

        }

        const token = requestDemoPasswordReset(
          form.email
        );

        router.push(
          `/reset-password?token=${encodeURIComponent(token)}`
        );

      }

      // ==================================
      // RESET PASSWORD
      // ==================================

      if (isReset) {

        if (!resetToken) {

          throw new Error(
            "Invalid reset request. Please request a new reset."
          );

        }

        await resetDemoPassword(
          resetToken,
          form.password
        );

        setForm((previous) => ({
          ...previous,
          password: "",
          confirmPassword: "",
        }));

        setSuccess(
          "Your demo password has been updated successfully."
        );

      }

    } catch (error) {

      setError(

        error instanceof Error

          ? error.message

          : "Something went wrong. Please try again."

      );

    } finally {

      setLoading(false);

    }

  };

  return (
    <div className="min-w-0">

      {/* ==================================
          HEADING
      ================================== */}

      <div className="mb-5">

        <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">

          <Icon size={23} />

        </div>

        <h1 className="font-serif text-2xl font-bold text-primary sm:text-3xl">

          {config.title}

        </h1>

        <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:text-sm">

          {config.description}

        </p>

      </div>

      {/* ==================================
          SUCCESS MESSAGE
      ================================== */}

      {success ? (

        <div
          role="status"
          className="rounded-xl border border-green-200 bg-green-50 p-4 text-center sm:p-5"
        >

          <div className="mx-auto mb-3 flex size-12 items-center justify-center rounded-full bg-green-100 text-green-700">

            <CircleCheck size={27} />

          </div>

          <h2 className="font-serif text-lg font-bold text-green-800">

            {isRegister
              ? "Registration Successful"
              : "Password Updated"}

          </h2>

          <p className="mt-2 text-xs leading-6 text-green-700 sm:text-sm">

            {success}

          </p>

          <Link
            href="/login"
            className="mt-4 inline-flex min-h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-semibold text-white hover:bg-primary-dark"
          >

            Go to Login

            <ArrowRight size={16} />

          </Link>

        </div>

      ) : (

        /* ==================================
            AUTH FORM
        ================================== */

        <form
          onSubmit={handleSubmit}
          className="space-y-3.5"
        >

          {/* Registration Fields */}

          {isRegister && (

            <>

              <AuthField
                label="Full Name *"
                htmlFor="auth-name"
              >

                <input
                  id="auth-name"
                  type="text"
                  required
                  disabled={loading}
                  autoComplete="name"
                  maxLength={100}
                  value={form.name}
                  placeholder="Enter full name"
                  onChange={(event) =>
                    updateField(
                      "name",
                      event.target.value
                    )
                  }
                  className={inputClass}
                />

              </AuthField>

              <AuthField
                label="Username *"
                htmlFor="auth-username"
              >

                <input
                  id="auth-username"
                  type="text"
                  required
                  disabled={loading}
                  autoComplete="username"
                  minLength={3}
                  maxLength={30}
                  value={form.username}
                  placeholder="Choose username"
                  onChange={(event) =>
                    updateField(
                      "username",
                      event.target.value
                    )
                  }
                  className={inputClass}
                />

                <p className="mt-1 text-[11px] text-gray-500">

                  Use letters, numbers, dots,
                  hyphens or underscores.

                </p>

              </AuthField>

            </>

          )}

          {/* Email / Username */}

          {(isRegister || isForgot) && (

            <AuthField
              label={
                isForgot
                  ? "Registered Email / Username *"
                  : "Email Address *"
              }
              htmlFor="auth-email"
            >

              <input
                id="auth-email"
                type={isForgot ? "text" : "email"}
                required
                disabled={loading}
                autoComplete={
                  isForgot ? "username" : "email"
                }
                value={form.email}
                placeholder={
                  isForgot
                    ? "Enter email or username"
                    : "Enter email address"
                }
                onChange={(event) =>
                  updateField(
                    "email",
                    event.target.value
                  )
                }
                className={inputClass}
              />

            </AuthField>

          )}

          {/* Mobile Number */}

          {isRegister && (

            <AuthField
              label="Mobile Number (Optional)"
              htmlFor="auth-phone"
            >

              <input
                id="auth-phone"
                type="tel"
                inputMode="numeric"
                disabled={loading}
                autoComplete="tel-national"
                maxLength={10}
                pattern="[0-9]{10}"
                value={form.phone}
                placeholder="Enter mobile number"
                onChange={(event) =>
                  updateField(
                    "phone",
                    event.target.value
                      .replace(/\D/g, "")
                      .slice(0, 10)
                  )
                }
                className={inputClass}
              />

            </AuthField>

          )}

          {/* ==================================
              PASSWORD FIELDS
          ================================== */}

          {!isForgot && (

            <>

              {/* Password */}

              <AuthField
                label={
                  isReset
                    ? "New Password *"
                    : "Password *"
                }
                htmlFor="auth-password"
              >

                <div className="relative">

                  <input
                    id="auth-password"
                    type={
                      showPassword
                        ? "text"
                        : "password"
                    }
                    required
                    disabled={loading}
                    minLength={8}
                    autoComplete="new-password"
                    value={form.password}
                    placeholder="Minimum 8 characters"
                    onChange={(event) =>
                      updateField(
                        "password",
                        event.target.value
                      )
                    }
                    className={`${inputClass} pr-10`}
                  />

                  <button
                    type="button"
                    aria-label={
                      showPassword
                        ? "Hide password"
                        : "Show password"
                    }
                    onClick={() =>
                      setShowPassword(
                        (previous) => !previous
                      )
                    }
                    className="
                      absolute right-2 top-1/2
                      flex size-8 -translate-y-1/2
                      items-center justify-center
                      rounded text-gray-500
                      hover:text-primary
                    "
                  >

                    {showPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />}

                  </button>

                </div>

              </AuthField>

              {/* Confirm Password */}

              <AuthField
                label="Confirm Password *"
                htmlFor="auth-confirm-password"
              >

                <div className="relative">

                  <input
                    id="auth-confirm-password"
                    type={
                      showConfirmPassword
                        ? "text"
                        : "password"
                    }
                    required
                    disabled={loading}
                    minLength={8}
                    autoComplete="new-password"
                    value={form.confirmPassword}
                    placeholder="Confirm your password"
                    onChange={(event) =>
                      updateField(
                        "confirmPassword",
                        event.target.value
                      )
                    }
                    className={`${inputClass} pr-10`}
                  />

                  <button
                    type="button"
                    aria-label={
                      showConfirmPassword
                        ? "Hide confirm password"
                        : "Show confirm password"
                    }
                    onClick={() =>
                      setShowConfirmPassword(
                        (previous) => !previous
                      )
                    }
                    className="
                      absolute right-2 top-1/2
                      flex size-8 -translate-y-1/2
                      items-center justify-center
                      rounded text-gray-500
                      hover:text-primary
                    "
                  >

                    {showConfirmPassword
                      ? <EyeOff size={18} />
                      : <Eye size={18} />}

                  </button>

                </div>

              </AuthField>

              {/* Password Matching */}

              {form.confirmPassword && (

                <p
                  className={`
                    text-xs
                    ${
                      form.password === form.confirmPassword

                        ? "text-green-700"

                        : "text-red-600"
                    }
                  `}
                >

                  {form.password === form.confirmPassword

                    ? "Passwords match."

                    : "Passwords do not match."}

                </p>

              )}

            </>

          )}

          {/* ==================================
              RESET TOKEN INFORMATION
          ================================== */}

          {isReset && !resetToken && (

            <div className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700">

              Reset token is missing.

              {" "}

              <Link
                href="/forgot-password"
                className="font-semibold underline"
              >

                Request a new reset

              </Link>

            </div>

          )}

          {/* ==================================
              ERROR MESSAGE
          ================================== */}

          {error && (

            <div
              role="alert"
              className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700"
            >

              <Info
                size={17}
                className="shrink-0"
              />

              {error}

            </div>

          )}

          {/* ==================================
              DEMO INFORMATION
          ================================== */}

          <div className="flex items-start gap-2 rounded-lg border border-secondary/20 bg-[#fcf5e1] p-3">

            <Info
              size={16}
              className="mt-0.5 shrink-0 text-primary"
            />

            <p className="text-[11px] leading-5 text-gray-600">

              {isRegister

                ? "Use sample information only. Your demo account will be stored in this browser."

                : isForgot

                  ? "Local password reset only. No email or OTP will be sent."

                  : "Reset requests work in the same browser tab and expire after 10 minutes."}

            </p>

          </div>

          {/* ==================================
              SUBMIT BUTTON
          ================================== */}

          <button
            type="submit"
            disabled={

              loading ||

              Boolean(isReset && !resetToken)

            }
            className="
              flex min-h-11 w-full
              items-center justify-center gap-2
              rounded-lg bg-primary px-4
              py-2.5 text-sm font-semibold
              text-white transition-colors
              hover:bg-primary-dark
              disabled:cursor-not-allowed
              disabled:opacity-50
            "
          >

            {loading ? (

              <>

                <LoaderCircle
                  size={17}
                  className="animate-spin"
                />

                Please wait...

              </>

            ) : (

              <>

                {config.button}

                <ArrowRight size={17} />

              </>

            )}

          </button>

        </form>

      )}

      {/* ==================================
          FOOTER LINKS
      ================================== */}

      <div className="mt-5 border-t border-border pt-4 text-center">

        {isRegister && !success ? (

          <p className="text-xs text-gray-500">

            Already have an account?{" "}

            <Link
              href="/login"
              className="font-semibold text-primary hover:underline"
            >

              Sign In

            </Link>

          </p>

        ) : (

          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-xs font-semibold text-primary hover:underline"
          >

            <ArrowLeft size={15} />

            Back to Login

          </Link>

        )}

      </div>

    </div>
  );
}