"use client";

import {
  useState,
  type FormEvent,
} from "react";

import Link from "next/link";

import { useRouter } from "next/navigation";

import {
  UserRound,
  LockKeyhole,
  Eye,
  EyeOff,
  ArrowRight,
  Info,
  UserRoundPlus,
  LoaderCircle,
} from "lucide-react";

import {
  loginDemoUser,
  dashboardRoutes,
} from "../lib/demo-auth";

// ==========================================
// DEMO ACCOUNTS
// ==========================================

const demoAccounts = [

  {
    role: "Admin",
    username: "demo-admin",
  },

  {
    role: "Student",
    username: "demo-student",
  },

  {
    role: "Teacher",
    username: "demo-teacher",
  },

  {
    role: "Parent",
    username: "demo-parent",
  },

  {
    role: "Donor",
    username: "demo-donor",
  },

];

// ==========================================
// LOGIN FORM
// ==========================================

export default function LoginForm() {

  const router = useRouter();

  // ========================================
  // STATES
  // ========================================

  const [username, setUsername] =
    useState("");

  const [password, setPassword] =
    useState("");

  const [remember, setRemember] =
    useState(false);

  const [showPassword, setShowPassword] =
    useState(false);

  const [loading, setLoading] =
    useState(false);

  const [message, setMessage] =
    useState("");

  // ========================================
  // LOGIN SUBMISSION
  // ========================================

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    if (loading) return;

    setMessage("");

    if (!username.trim() || !password) {

      setMessage(
        "Please enter your username and password."
      );

      return;

    }

    setLoading(true);

    try {

      const session = await loginDemoUser(
        username,
        password,
        remember
      );

      const dashboardRoute =
        dashboardRoutes[session.role];

      router.replace(dashboardRoute);

    } catch (error) {

      setMessage(

        error instanceof Error

          ? error.message

          : "Unable to sign in. Please try again."

      );

    } finally {

      setLoading(false);

    }

  };

  // ========================================
  // AUTO FILL DEMO CREDENTIALS
  // ========================================

  const fillDemoCredentials = (
    demoUsername: string
  ) => {

    setUsername(demoUsername);

    setPassword("Demo@12345");

    setMessage("");

  };

  return (
    <div className="min-w-0">

      {/* ==================================
          LOGIN HEADING
      ================================== */}

      <div className="mb-5">

        <div className="mb-3 flex size-10 items-center justify-center rounded-xl bg-primary/10 text-primary">

          <LockKeyhole size={22} />

        </div>

        <h1 className="font-serif text-2xl font-bold text-primary sm:text-3xl">

          Welcome Back

        </h1>

        <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:text-sm">

          Sign in to your madarsa demo account.

        </p>

      </div>

      {/* ==================================
          LOGIN FORM
      ================================== */}

      <form
        onSubmit={handleSubmit}
        className="space-y-3.5"
      >

        {/* Username */}

        <div>

          <label
            htmlFor="username"
            className="mb-1.5 block text-sm font-medium"
          >

            Username / Email / Mobile

          </label>

          <div className="relative">

            <UserRound
              size={17}
              className="
                pointer-events-none absolute
                left-3 top-1/2
                -translate-y-1/2
                text-gray-400
              "
            />

            <input
              id="username"
              name="username"
              type="text"
              required
              autoComplete="username"
              disabled={loading}
              placeholder="Enter username or email"
              value={username}
              onChange={(event) => {

                setUsername(event.target.value);

                setMessage("");

              }}
              className="
                h-11 w-full rounded-lg
                border border-border bg-surface
                pl-10 pr-3 text-sm
                outline-none transition
                focus:border-primary
                focus:ring-2 focus:ring-primary/10
                disabled:opacity-60
              "
            />

          </div>

        </div>

        {/* Password */}

        <div>

          <label
            htmlFor="password"
            className="mb-1.5 block text-sm font-medium"
          >

            Password

          </label>

          <div className="relative">

            <LockKeyhole
              size={17}
              className="
                pointer-events-none absolute
                left-3 top-1/2
                -translate-y-1/2
                text-gray-400
              "
            />

            <input
              id="password"
              name="password"
              type={showPassword ? "text" : "password"}
              required
              disabled={loading}
              autoComplete="current-password"
              placeholder="Enter your password"
              value={password}
              onChange={(event) => {

                setPassword(event.target.value);

                setMessage("");

              }}
              className="
                h-11 w-full rounded-lg
                border border-border bg-surface
                pl-10 pr-11 text-sm
                outline-none transition
                focus:border-primary
                focus:ring-2 focus:ring-primary/10
                disabled:opacity-60
              "
            />

            {/* Show and Hide Password */}

            <button
              type="button"
              aria-label={
                showPassword
                  ? "Hide password"
                  : "Show password"
              }
              onClick={() =>
                setShowPassword((previous) => !previous)
              }
              className="
                absolute right-2 top-1/2
                flex size-8 -translate-y-1/2
                items-center justify-center
                rounded-md text-gray-500
                hover:text-primary
              "
            >

              {showPassword ? (

                <EyeOff size={18} />

              ) : (

                <Eye size={18} />

              )}

            </button>

          </div>

        </div>

        {/* ==================================
            REMEMBER AND FORGOT PASSWORD
        ================================== */}

        <div className="flex flex-wrap items-center justify-between gap-2">

          <label className="flex cursor-pointer items-center gap-2 text-xs text-gray-600">

            <input
              type="checkbox"
              checked={remember}
              disabled={loading}
              onChange={(event) =>
                setRemember(event.target.checked)
              }
              className="size-4 shrink-0 accent-green-800"
            />

            Remember Me

          </label>

          <Link
            href="/forgot-password"
            className="text-xs font-semibold text-primary hover:underline"
          >

            Forgot Password?

          </Link>

        </div>

        {/* ==================================
            ERROR MESSAGE
        ================================== */}

        {message && (

          <div
            role="alert"
            className="
              flex items-start gap-2
              rounded-lg border border-red-200
              bg-red-50 p-3 text-xs
              leading-5 text-red-700
            "
          >

            <Info
              size={17}
              className="shrink-0"
            />

            {message}

          </div>

        )}

        {/* ==================================
            LOGIN BUTTON
        ================================== */}

        <button
          type="submit"
          disabled={loading}
          className="
            group flex min-h-11 w-full
            items-center justify-center
            gap-2 rounded-lg bg-primary
            px-4 py-2 text-sm font-semibold
            text-white transition-colors
            hover:bg-primary-dark
            disabled:cursor-not-allowed
            disabled:opacity-60
          "
        >

          {loading ? (

            <>

              <LoaderCircle
                size={18}
                className="animate-spin"
              />

              Signing In...

            </>

          ) : (

            <>

              Sign In

              <ArrowRight
                size={17}
                className="transition-transform group-hover:translate-x-1"
              />

            </>

          )}

        </button>

      </form>

      {/* ==================================
          REGISTER SECTION
      ================================== */}

      <div className="mt-4">

        <div className="mb-3 flex items-center gap-3">

          <span className="h-px flex-1 bg-border" />

          <span className="text-[11px] text-gray-400">

            OR

          </span>

          <span className="h-px flex-1 bg-border" />

        </div>

        <Link
          href="/register"
          className="
            flex min-h-10 w-full
            items-center justify-center
            gap-2 rounded-lg border
            border-primary/30 px-4 py-2
            text-sm font-semibold text-primary
            transition-colors hover:border-primary
            hover:bg-primary/5
          "
        >

          <UserRoundPlus size={17} />

          Create New Account

        </Link>

      </div>

      {/* ==================================
          DEMO LOGIN ACCOUNTS
      ================================== */}

      <details className="group mt-4 overflow-hidden rounded-lg border border-secondary/25 bg-[#fcf5e1]">

        <summary className="cursor-pointer p-3 text-xs font-semibold text-primary">

          Demo Login Credentials

        </summary>

        <div className="border-t border-secondary/20 p-3">

          <p className="mb-3 text-[11px] leading-5 text-gray-500">

            Select a demo account to fill its
            login credentials automatically.

          </p>

          <div className="grid grid-cols-2 gap-2">

            {demoAccounts.map((account) => (

              <button
                key={account.username}
                type="button"
                disabled={loading}
                onClick={() =>
                  fillDemoCredentials(account.username)
                }
                className="
                  rounded-md border border-secondary/20
                  bg-white px-2 py-2 text-left
                  transition-colors hover:border-primary
                  hover:bg-primary/5
                  disabled:opacity-50
                "
              >

                <span className="block text-xs font-semibold text-primary">

                  {account.role}

                </span>

                <span className="mt-0.5 block break-all text-[10px] text-gray-500">

                  {account.username}

                </span>

              </button>

            ))}

          </div>

          <div className="mt-3 rounded-md bg-white p-2 text-xs text-gray-600">

            Demo Password:{" "}

            <span className="font-semibold text-primary">

              Demo@12345

            </span>

          </div>

          <p className="mt-2 text-[10px] leading-4 text-gray-500">

            These accounts are for local frontend
            testing only.

          </p>

        </div>

      </details>

      {/* ==================================
          LOGIN SUPPORT
      ================================== */}

      <div className="mt-4 border-t border-border pt-3 text-center">

        <p className="text-xs text-gray-500">

          Having trouble signing in?

        </p>

        <Link
          href="/contact"
          className="mt-1 inline-block text-xs font-semibold text-primary hover:underline"
        >

          Contact Madarsa Office

        </Link>

      </div>

    </div>
  );
}