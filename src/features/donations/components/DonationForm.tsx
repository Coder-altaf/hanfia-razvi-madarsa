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
  ArrowRight,
} from "lucide-react";

import {
  donationAmounts,
  donationPurposes,
} from "@/data/donations";

// ==========================================
// PROPS
// ==========================================

interface DonationFormProps {
  whatsapp: string;
  initialPurpose?: string;
}

// ==========================================
// INPUT STYLE
// ==========================================

const inputClass = `
  min-h-10 w-full rounded-lg
  border border-border bg-surface
  px-3 py-2 text-sm outline-none
  transition focus:border-primary
  focus:ring-2 focus:ring-primary/10
`;

// ==========================================
// MAIN COMPONENT
// ==========================================

export default function DonationForm({
  whatsapp,
  initialPurpose = "",
}: DonationFormProps) {

  const [purpose, setPurpose] = useState(
    donationPurposes.some(
      (item) => item.id === initialPurpose
    )
      ? initialPurpose
      : ""
  );

  const [amount, setAmount] = useState("");

  const [donorName, setDonorName] = useState("");

  const [anonymous, setAnonymous] = useState(false);

  const [feedback, setFeedback] = useState("");

  const [isError, setIsError] = useState(false);

  const [whatsappUrl, setWhatsappUrl] = useState("");

  // ========================================
  // WHATSAPP NUMBER
  // ========================================

  const rawNumber = whatsapp.replace(/\D/g, "");

  const whatsappNumber =
    rawNumber.length === 10
      ? `91${rawNumber}`
      : rawNumber;

  const hasValidWhatsapp =
    /^[1-9][0-9]{7,14}$/.test(whatsappNumber);

  // ========================================
  // SELECTED PURPOSE
  // ========================================

  const selectedPurpose = donationPurposes.find(
    (item) => item.id === purpose
  );

  const donationAmount = Number(amount);

  const isValidAmount =
    Number.isSafeInteger(donationAmount) &&
    donationAmount > 0;

  // ========================================
  // RESET FEEDBACK
  // ========================================

  const resetFeedback = () => {

    setFeedback("");

    setWhatsappUrl("");

    setIsError(false);

  };

  // ========================================
  // ERROR HANDLER
  // ========================================

  const showError = (message: string) => {

    setFeedback(message);

    setIsError(true);

  };

  // ========================================
  // PREPARE DONATION ENQUIRY
  // ========================================

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {

    event.preventDefault();

    resetFeedback();

    if (!selectedPurpose) {

      showError("Please select a donation purpose.");

      return;

    }

    if (!isValidAmount) {

      showError(
        "Please enter a valid donation amount in whole rupees."
      );

      return;

    }

    if (!hasValidWhatsapp) {

      showError(
        "Donation enquiry WhatsApp number is not configured correctly."
      );

      return;

    }

    const donor = anonymous

      ? "Name not included"

      : donorName.trim() || "Not provided";

    const message = [

      "Assalamu Alaikum,",

      "",

      "I would like to make a donation to MAKTAB HANFIA RAZWIA.",

      "",

      `Donation Purpose: ${selectedPurpose.title}`,

      `Donation Amount: ₹${donationAmount.toLocaleString("en-IN")}`,

      `Donor Name: ${donor}`,

      "",

      "Please share the verified donation payment details.",

    ].join("\n");

    setWhatsappUrl(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`
    );

    setFeedback(
      "Your donation enquiry is ready. Continue on WhatsApp to contact the madarsa."
    );

  };

  return (
    <section
      id="donation-form"
      className="min-w-0 scroll-mt-36 rounded-xl border border-border bg-surface p-3 sm:p-5"
    >

      {/* Heading */}

      <div className="mb-4 flex items-center gap-3">

        <div className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary/10 text-primary">

          <HeartHandshake size={22} />

        </div>

        <div>

          <h2 className="font-serif text-lg font-bold text-primary sm:text-xl">

            Make a Donation

          </h2>

          <p className="mt-0.5 text-xs text-gray-500">

            Prepare your donation enquiry.

          </p>

        </div>

      </div>

      {/* Form */}

      <form
        onSubmit={handleSubmit}
        className="space-y-4"
        noValidate
      >

        {/* Donation Purpose */}

        <div>

          <label
            htmlFor="donation-purpose"
            className="mb-1.5 block text-xs font-semibold text-primary sm:text-sm"
          >

            Donation Purpose *

          </label>

          <select
            id="donation-purpose"
            required
            value={purpose}
            onChange={(event) => {

              setPurpose(event.target.value);

              resetFeedback();

            }}
            className={inputClass}
          >

            <option value="">

              Select donation purpose

            </option>

            {donationPurposes.map((item) => (

              <option
                key={item.id}
                value={item.id}
              >

                {item.title}

              </option>

            ))}

          </select>

          {selectedPurpose && (

            <p className="mt-2 text-xs leading-5 text-gray-500">

              {selectedPurpose.description}

            </p>

          )}

        </div>

        {/* Amount Selection */}

        <div>

          <p className="mb-2 text-xs font-semibold text-primary sm:text-sm">

            Select Amount

          </p>

          <div className="grid grid-cols-3 gap-2">

            {donationAmounts.map((value) => {

              const isSelected =
                amount === String(value);

              return (

                <button
                  key={value}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => {

                    setAmount(String(value));

                    resetFeedback();

                  }}
                  className={`
                    min-h-10 rounded-lg border
                    px-1.5 py-2 text-xs
                    font-semibold transition-colors
                    sm:text-sm
                    ${
                      isSelected

                        ? "border-primary bg-primary text-white"

                        : "border-border bg-surface text-primary hover:border-primary"
                    }
                  `}
                >

                  ₹{value.toLocaleString("en-IN")}

                </button>

              );

            })}

          </div>

        </div>

        {/* Custom Amount */}

        <div>

          <label
            htmlFor="donation-amount"
            className="mb-1.5 block text-xs font-semibold text-primary sm:text-sm"
          >

            Donation Amount (₹) *

          </label>

          <input
            id="donation-amount"
            type="number"
            inputMode="numeric"
            min="1"
            step="1"
            required
            value={amount}
            placeholder="Enter donation amount"
            onChange={(event) => {

              setAmount(event.target.value);

              resetFeedback();

            }}
            className={inputClass}
          />

        </div>

        {/* Anonymous Donation */}

        <label className="flex cursor-pointer items-start gap-2.5 rounded-lg border border-border bg-primary/5 p-3">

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

            <span className="block text-xs font-medium text-primary sm:text-sm">

              Donate without including my name

            </span>

            <p className="mt-1 text-[11px] leading-4 text-gray-500">

              Your name will not be included in the message.
              WhatsApp may still identify your account.

            </p>

          </div>

        </label>

        {/* Donor Name */}

        {!anonymous && (

          <div>

            <label
              htmlFor="donor-name"
              className="mb-1.5 block text-xs font-semibold text-primary sm:text-sm"
            >

              Donor Name (Optional)

            </label>

            <input
              id="donor-name"
              type="text"
              autoComplete="name"
              maxLength={100}
              value={donorName}
              placeholder="Enter your full name"
              onChange={(event) => {

                setDonorName(event.target.value);

                resetFeedback();

              }}
              className={inputClass}
            />

          </div>

        )}

        {/* Donation Summary */}

        <div className="rounded-lg border border-primary/10 bg-primary/5 p-3">

          <p className="mb-2 text-xs font-semibold text-primary">

            Contribution Summary

          </p>

          <div className="flex items-center justify-between gap-3">

            <div className="min-w-0">

              <p className="text-xs text-gray-500">

                Donation Purpose

              </p>

              <p className="mt-1 break-words text-sm font-semibold text-primary">

                {selectedPurpose?.title || "Not Selected"}

              </p>

            </div>

            <div className="shrink-0 text-right">

              <p className="text-xs text-gray-500">

                Amount

              </p>

              <p className="font-serif text-xl font-bold text-primary">

                ₹{isValidAmount
                  ? donationAmount.toLocaleString("en-IN")
                  : "0"}

              </p>

            </div>

          </div>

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
          className="flex min-h-11 w-full items-center justify-center gap-2 rounded-lg bg-primary px-3 py-2.5 text-xs font-semibold text-white hover:bg-primary-dark sm:text-sm"
        >

          <HeartHandshake size={18} />

          Prepare Donation Enquiry

          <ArrowRight size={15} />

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

        {/* Payment Information */}

        <div className="flex items-start gap-2">

          <ShieldCheck
            size={17}
            className="shrink-0 text-primary"
          />

          <p className="text-[11px] leading-5 text-gray-500">

            This form prepares an enquiry only.
            No payment will be deducted.
            Official receipts are issued separately by
            the madarsa after payment verification.

          </p>

        </div>

      </form>

    </section>
  );
}