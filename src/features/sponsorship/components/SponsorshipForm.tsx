"use client";

import {
  useState,
  type FormEvent,
} from "react";

import {
  HeartHandshake,
  MessageCircle,
  Info,
  ShieldCheck,
} from "lucide-react";

import {
  sponsorshipPlans,
  sponsorshipAmounts,
  sponsorshipDurations,
  type SponsorshipDuration,
} from "@/data/sponsorship";

// ==========================================
// PROPS
// ==========================================

interface SponsorshipFormProps {
  whatsapp: string;
}

// ==========================================
// INPUT STYLES
// ==========================================

const inputClass = `
  min-h-10 w-full rounded-lg
  border border-border bg-surface
  px-3 py-2 text-sm outline-none
  focus:border-primary
  focus:ring-2 focus:ring-primary/10
`;

// ==========================================
// COMPONENT
// ==========================================

export default function SponsorshipForm({
  whatsapp,
}: SponsorshipFormProps) {

  const [category, setCategory] = useState("");

  const [duration, setDuration] =
    useState<SponsorshipDuration>("monthly");

  const [studentCount, setStudentCount] =
    useState("1");

  const [amount, setAmount] = useState("");

  const [sponsorName, setSponsorName] =
    useState("");

  const [anonymous, setAnonymous] =
    useState(false);

  const [feedback, setFeedback] =
    useState("");

  const [isError, setIsError] =
    useState(false);

  const [whatsappUrl, setWhatsappUrl] =
    useState("");

  // ========================================
  // CALCULATIONS
  // ========================================

  const selectedPlan = sponsorshipPlans.find(
    (plan) => plan.id === category
  );

  const students = Number(studentCount);

  const amountPerStudent = Number(amount);

  const totalAmount = students * amountPerStudent;

  const validAmount =
    Number.isSafeInteger(amountPerStudent) &&
    amountPerStudent > 0;

  const validStudents =
    Number.isInteger(students) &&
    students >= 1 &&
    students <= 100;

  const validTotal =
    Number.isSafeInteger(totalAmount) &&
    totalAmount > 0;

  const displayTotal =
    validAmount && validStudents && validTotal
      ? totalAmount
      : 0;

  const durationLabel =
    sponsorshipDurations.find(
      (item) => item.value === duration
    )?.label || "";

  // ========================================
  // WHATSAPP
  // ========================================

  const rawNumber = whatsapp.replace(/\D/g, "");

  const whatsappNumber =
    rawNumber.length === 10
      ? `91${rawNumber}`
      : rawNumber;

  const hasValidWhatsapp =
    /^[1-9][0-9]{7,14}$/.test(whatsappNumber);

  // ========================================
  // FEEDBACK
  // ========================================

  const resetFeedback = () => {

    setFeedback("");

    setWhatsappUrl("");

    setIsError(false);

  };

  const showError = (message: string) => {

    setFeedback(message);

    setIsError(true);

  };

  // ========================================
  // FORM SUBMISSION
  // ========================================

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    resetFeedback();

    if (!selectedPlan) {

      showError("Please select a sponsorship category.");

      return;

    }

    if (!validStudents) {

      showError(
        "Please enter a valid number of students between 1 and 100."
      );

      return;

    }

    if (!validAmount || !validTotal) {

      showError(
        "Please enter a valid contribution amount in whole rupees."
      );

      return;

    }

    if (!hasValidWhatsapp) {

      showError(
        "Sponsorship enquiry contact is not configured correctly."
      );

      return;

    }

    const message = [

      "Assalamu Alaikum,",

      "",

      "I would like to enquire about student sponsorship at MAKTAB HANFIA RAZWIA.",

      "",

      `Sponsorship Category: ${selectedPlan.title}`,

      `Duration: ${durationLabel}`,

      `Number of Students: ${students}`,

      `Proposed Amount per Student: ₹${amountPerStudent.toLocaleString("en-IN")}`,

      `Proposed Total (${durationLabel}): ₹${totalAmount.toLocaleString("en-IN")}`,

      `Sponsor Name: ${
        anonymous
          ? "Name not included"
          : sponsorName.trim() || "Not provided"
      }`,

      "",

      "Please confirm the sponsorship availability, requirements and verified payment details.",

    ].join("\n");

    setWhatsappUrl(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    );

    setFeedback(
      "Your sponsorship enquiry is ready. Continue on WhatsApp."
    );

  };

  return (
    <section
      id="sponsorship-form"
      className="min-w-0 scroll-mt-36 rounded-xl border border-border bg-surface p-3 sm:p-5"
    >

      {/* Heading */}

      <div className="mb-4 flex items-center gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <HeartHandshake size={22} />

        </div>

        <div>

          <h2 className="font-serif text-lg font-bold text-primary sm:text-xl">

            Sponsorship Enquiry

          </h2>

          <p className="mt-1 text-xs text-gray-500">

            Choose your sponsorship preferences.

          </p>

        </div>

      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >

        {/* Category */}

        <div>

          <label
            htmlFor="sponsorship-category"
            className="mb-2 block text-sm font-medium text-primary"
          >

            Sponsorship Category *

          </label>

          <select
            id="sponsorship-category"
            required
            value={category}
            onChange={(event) => {

              setCategory(event.target.value);

              resetFeedback();

            }}
            className={inputClass}
          >

            <option value="">

              Select category

            </option>

            {sponsorshipPlans.map((plan) => (

              <option
                key={plan.id}
                value={plan.id}
              >

                {plan.title}

              </option>

            ))}

          </select>

        </div>

        {/* Sponsorship Duration */}

        <div>

          <p className="mb-2 text-sm font-medium text-primary">

            Sponsorship Duration

          </p>

          <div className="grid grid-cols-3 gap-2">

            {sponsorshipDurations.map((item) => (

              <button
                key={item.value}
                type="button"
                aria-pressed={duration === item.value}
                onClick={() => {

                  setDuration(item.value);

                  resetFeedback();

                }}
                className={`
                  min-h-10 rounded-lg border
                  px-2 py-2 text-xs font-semibold
                  ${
                    duration === item.value

                      ? "border-primary bg-primary text-white"

                      : "border-border text-primary hover:bg-primary/5"
                  }
                `}
              >

                {item.label}

              </button>

            ))}

          </div>

        </div>

        {/* Number of Students */}

        <div>

          <label
            htmlFor="sponsorship-students"
            className="mb-2 block text-sm font-medium text-primary"
          >

            Number of Students *

          </label>

          <input
            id="sponsorship-students"
            type="number"
            inputMode="numeric"
            min="1"
            max="100"
            step="1"
            required
            value={studentCount}
            onChange={(event) => {

              setStudentCount(event.target.value);

              resetFeedback();

            }}
            className={inputClass}
          />

        </div>

        {/* Contribution Amount */}

        <div>

          <p className="mb-2 text-sm font-medium text-primary">

            Proposed Amount per Student

          </p>

          <div className="grid grid-cols-3 gap-2">

            {sponsorshipAmounts.map((value) => (

              <button
                key={value}
                type="button"
                aria-pressed={amount === String(value)}
                onClick={() => {

                  setAmount(String(value));

                  resetFeedback();

                }}
                className={`
                  min-h-10 rounded-lg border
                  px-2 py-2 text-xs font-semibold
                  sm:text-sm
                  ${
                    amount === String(value)

                      ? "border-primary bg-primary text-white"

                      : "border-border text-primary hover:bg-primary/5"
                  }
                `}
              >

                ₹{value.toLocaleString("en-IN")}

              </button>

            ))}

          </div>

          <input
            aria-label="Custom contribution amount per student"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            required
            placeholder="Enter custom amount"
            value={amount}
            onChange={(event) => {

              setAmount(event.target.value);

              resetFeedback();

            }}
            className={`${inputClass} mt-3`}
          />

          <p className="mt-2 text-[11px] leading-5 text-gray-500">

            Suggested contribution amounts are not
            confirmed sponsorship fees.

          </p>

        </div>

        {/* Sponsor Name */}

        {!anonymous && (

          <div>

            <label
              htmlFor="sponsor-name"
              className="mb-2 block text-sm font-medium text-primary"
            >

              Sponsor Name (Optional)

            </label>

            <input
              id="sponsor-name"
              type="text"
              autoComplete="name"
              maxLength={100}
              placeholder="Enter your name"
              value={sponsorName}
              onChange={(event) => {

                setSponsorName(event.target.value);

                resetFeedback();

              }}
              className={inputClass}
            />

          </div>

        )}

        {/* Anonymous */}

        <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-border p-3">

          <input
            type="checkbox"
            checked={anonymous}
            onChange={(event) => {

              setAnonymous(event.target.checked);

              resetFeedback();

            }}
            className="mt-0.5 size-4 shrink-0 accent-green-800"
          />

          <div>

            <span className="text-xs font-medium text-primary sm:text-sm">

              Do not include my name

            </span>

            <p className="mt-1 text-[11px] leading-4 text-gray-500">

              WhatsApp may still identify your account.

            </p>

          </div>

        </label>

        {/* Sponsorship Summary */}

        <div className="rounded-xl border border-primary/10 bg-primary/5 p-3 sm:p-4">

          <h3 className="mb-3 text-sm font-semibold text-primary">

            Contribution Summary

          </h3>

          <dl className="space-y-2">

            <div className="flex justify-between gap-3 text-xs">

              <dt className="text-gray-500">

                Number of Students

              </dt>

              <dd className="font-semibold text-primary">

                {validStudents ? students : "—"}

              </dd>

            </div>

            <div className="flex justify-between gap-3 text-xs">

              <dt className="text-gray-500">

                Duration

              </dt>

              <dd className="font-semibold text-primary">

                {durationLabel}

              </dd>

            </div>

            <div className="flex justify-between gap-3 text-xs">

              <dt className="text-gray-500">

                Amount per Student

              </dt>

              <dd className="font-semibold text-primary">

                ₹{validAmount
                  ? amountPerStudent.toLocaleString("en-IN")
                  : "0"}

              </dd>

            </div>

            <div className="mt-3 flex items-center justify-between gap-3 border-t border-primary/10 pt-3">

              <dt className="text-sm font-bold text-primary">

                Proposed Total

              </dt>

              <dd className="break-all text-right font-serif text-xl font-bold text-primary">

                ₹{displayTotal.toLocaleString("en-IN")}

              </dd>

            </div>

          </dl>

          <p className="mt-2 text-[11px] text-gray-500">

            {duration === "monthly"
              ? "Per month"
              : duration === "yearly"
                ? "Per year"
                : "One-time contribution"}

          </p>

        </div>

        {/* Feedback */}

        {feedback && (

          <div
            role={isError ? "alert" : "status"}
            className={`
              flex items-start gap-2 rounded-lg
              border p-3 text-xs leading-5
              ${
                isError

                  ? "border-red-200 bg-red-50 text-red-700"

                  : "border-green-200 bg-green-50 text-green-700"
              }
            `}
          >

            <Info
              size={17}
              className="shrink-0"
            />

            {feedback}

          </div>

        )}

        {/* Submit */}

        <button
          type="submit"
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-sm font-semibold text-white hover:bg-primary-dark"
        >

          <HeartHandshake size={18} />

          Prepare Sponsorship Enquiry

        </button>

        {/* WhatsApp */}

        {whatsappUrl && (

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-11 items-center justify-center gap-2 rounded-lg bg-green-700 px-3 py-2.5 text-sm font-semibold text-white hover:bg-green-800"
          >

            <MessageCircle size={18} />

            Continue on WhatsApp

          </a>

        )}

        {/* Safety Information */}

        <div className="flex items-start gap-2">

          <ShieldCheck
            size={17}
            className="shrink-0 text-primary"
          />

          <p className="text-[11px] leading-5 text-gray-500">

            No payment is collected through this form.
            Sponsorship arrangements are subject to
            institutional confirmation.

          </p>

        </div>

      </form>

    </section>
  );
}