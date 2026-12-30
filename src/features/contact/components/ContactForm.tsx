"use client";

import { useState, type FormEvent } from "react";

import {
  Mail,
  MessageCircle,
  Send,
  Info,
} from "lucide-react";

interface ContactFormProps {
  email: string;
  whatsapp: string;
}

const initialForm = {
  name: "",
  email: "",
  phone: "",
  subject: "",
  message: "",
};

const subjects = [
  "Admission Enquiry",
  "Education & Courses",
  "Examination & Results",
  "Donation & Sponsorship",
  "General Enquiry",
  "Other",
];

// ==========================================
// COMPACT INPUT STYLES
// ==========================================

const inputClass = `
  min-h-10 w-full
  rounded-lg border border-border
  bg-surface px-3 py-2
  text-base leading-5
  outline-none transition
  focus:border-primary
  focus:ring-2 focus:ring-primary/10
  sm:text-sm
`;

const labelClass = `
  mb-1.5 block text-xs font-medium
`;

// ==========================================
// COMPONENT
// ==========================================

export default function ContactForm({
  email,
  whatsapp,
}: ContactFormProps) {
  const [form, setForm] = useState(initialForm);

  const [feedback, setFeedback] = useState("");

  const [emailUrl, setEmailUrl] = useState("");

  const [whatsappUrl, setWhatsappUrl] = useState("");

  // ========================================
  // UPDATE FIELD
  // ========================================

  const updateField = (
    field: keyof typeof initialForm,
    value: string
  ) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFeedback("");
    setEmailUrl("");
    setWhatsappUrl("");
  };

  // ========================================
  // SUBMISSION
  // ========================================

  const handleSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (
      !form.name.trim() ||
      !/^\d{10}$/.test(form.phone) ||
      !form.subject ||
      !form.message.trim()
    ) {
      setFeedback(
        "Please complete all required fields."
      );

      return;
    }

    const message = [
      "Assalamu Alaikum,",
      "",
      "Enquiry for MAKTAB HANFIA RAZWIA",
      "",
      `Name: ${form.name}`,
      `Mobile: ${form.phone}`,
      `Email: ${form.email || "Not provided"}`,
      `Subject: ${form.subject}`,
      "",
      `Message: ${form.message}`,
    ].join("\n");

    const whatsappNumber =
      whatsapp.replace(/\D/g, "");

    if (!whatsappNumber && !email.trim()) {

      setFeedback(
        "Contact details are not configured."
      );

      return;
    }

    if (whatsappNumber) {

      setWhatsappUrl(
        `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
          message
        )}`
      );

    }

    if (email.trim()) {

      setEmailUrl(
        `mailto:${email}?subject=${encodeURIComponent(
          form.subject
        )}&body=${encodeURIComponent(message)}`
      );

    }

    setFeedback(
      "Your enquiry is ready. Choose WhatsApp or Email to send it."
    );
  };

  return (
    <section
      className="
        min-w-0 rounded-xl
        border border-border
        bg-surface p-3 sm:p-4
      "
    >

      {/* ==================================
          COMPACT HEADING
      ================================== */}

      <div className="mb-4">

        <h2
          className="
            flex items-center gap-2
            font-serif text-[20px]
            font-bold leading-tight
            text-primary
          "
        >

          <Mail size={20} className="shrink-0" />

          Contact Our Office

        </h2>

        <p className="mt-1 text-xs leading-5 text-gray-500">

          Send your enquiry through WhatsApp or Email.

        </p>

      </div>

      {/* ==================================
          FORM
      ================================== */}

      <form
        onSubmit={handleSubmit}
        className="space-y-3"
      >

        {/* Name and Mobile */}

        <div className="grid gap-3 sm:grid-cols-2">

          <div className="min-w-0">

            <label
              htmlFor="contact-name"
              className={labelClass}
            >

              Full Name *

            </label>

            <input
              id="contact-name"
              type="text"
              required
              maxLength={100}
              autoComplete="name"
              placeholder="Your name"
              value={form.name}
              onChange={(event) =>
                updateField(
                  "name",
                  event.target.value
                )
              }
              className={inputClass}
            />

          </div>

          <div className="min-w-0">

            <label
              htmlFor="contact-phone"
              className={labelClass}
            >

              Mobile Number *

            </label>

            <input
              id="contact-phone"
              type="tel"
              required
              inputMode="tel"
              autoComplete="tel"
              pattern="[0-9]{10}"
              maxLength={10}
              placeholder="Mobile number"
              value={form.phone}
              onChange={(event) =>
                updateField(
                  "phone",
                  event.target.value.replace(/\D/g, "")
                )
              }
              className={inputClass}
            />

          </div>

        </div>

        {/* Email */}

        <div>

          <label
            htmlFor="contact-email"
            className={labelClass}
          >

            Email Address

          </label>

          <input
            id="contact-email"
            type="email"
            autoComplete="email"
            maxLength={150}
            placeholder="Email address"
            value={form.email}
            onChange={(event) =>
              updateField(
                "email",
                event.target.value
              )
            }
            className={inputClass}
          />

        </div>

        {/* Subject */}

        <div>

          <label
            htmlFor="contact-subject"
            className={labelClass}
          >

            Subject *

          </label>

          <select
            id="contact-subject"
            required
            value={form.subject}
            onChange={(event) =>
              updateField(
                "subject",
                event.target.value
              )
            }
            className={inputClass}
          >

            <option value="">
              Select enquiry subject
            </option>

            {subjects.map((subject) => (

              <option
                key={subject}
                value={subject}
              >

                {subject}

              </option>

            ))}

          </select>

        </div>

        {/* Message */}

        <div>

          <label
            htmlFor="contact-message"
            className={labelClass}
          >

            Message *

          </label>

          <textarea
            id="contact-message"
            required
            rows={3}
            maxLength={1500}
            placeholder="Write your enquiry..."
            value={form.message}
            onChange={(event) =>
              updateField(
                "message",
                event.target.value
              )
            }
            className={`
              ${inputClass}
              min-h-[88px] resize-y
            `}
          />

        </div>

        {/* Feedback */}

        {feedback && (

          <div
            role="status"
            className="
              flex items-start gap-2
              rounded-lg bg-primary/5
              p-2.5 text-xs
              leading-5 text-primary
            "
          >

            <Info
              size={16}
              className="shrink-0"
            />

            {feedback}

          </div>

        )}

        {/* Submit Button */}

        <button
          type="submit"
          className="
            flex min-h-10 w-full
            items-center justify-center
            gap-2 rounded-lg bg-primary
            px-3 py-2 text-sm
            font-semibold text-white
            transition-colors
            hover:bg-primary-dark
          "
        >

          <Send size={16} />

          Prepare Enquiry

        </button>

        {/* WhatsApp and Email Actions */}

        {(whatsappUrl || emailUrl) && (

          <div
            className="
              grid gap-2
              min-[420px]:grid-cols-2
            "
          >

            {whatsappUrl && (

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="
                  flex min-h-10 items-center
                  justify-center gap-2
                  rounded-lg bg-green-700
                  px-3 py-2 text-xs
                  font-semibold text-white
                  hover:bg-green-800
                "
              >

                <MessageCircle size={16} />

                Send via WhatsApp

              </a>

            )}

            {emailUrl && (

              <a
                href={emailUrl}
                className="
                  flex min-h-10 items-center
                  justify-center gap-2
                  rounded-lg border border-primary
                  px-3 py-2 text-xs
                  font-semibold text-primary
                  hover:bg-primary/5
                "
              >

                <Mail size={16} />

                Send via Email

              </a>

            )}

          </div>

        )}

      </form>

    </section>
  );
}