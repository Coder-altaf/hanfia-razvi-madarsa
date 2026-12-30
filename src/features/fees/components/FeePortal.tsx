"use client";

import {
  useState,
  useMemo,
  useRef,
  useSyncExternalStore,
  type FormEvent,
} from "react";

import Link from "next/link";

import {
  Wallet,
  Search,
  Printer,
  ReceiptText,
  Info,
} from "lucide-react";

import {
  demoFeeStudent,
  demoFeeBill,
  totalDemoFee,
  formatFee,
  FEE_STORAGE_KEY,
  type FeePayment,
} from "@/data/fees";

// ==========================================
// LOCAL STORAGE HELPERS
// ==========================================

const STORAGE_EVENT = "hanfia-fee-updated";

function getSnapshot() {
  try {
    return localStorage.getItem(FEE_STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getServerSnapshot() {
  return "[]";
}

function subscribe(callback: () => void) {
  window.addEventListener("storage", callback);
  window.addEventListener(STORAGE_EVENT, callback);

  return () => {
    window.removeEventListener("storage", callback);
    window.removeEventListener(STORAGE_EVENT, callback);
  };
}

function parsePayments(raw: string): FeePayment[] {
  try {
    const data: unknown = JSON.parse(raw);

    if (!Array.isArray(data)) return [];

    return data.filter(
      (item): item is FeePayment =>
        item !== null &&
        typeof item === "object" &&
        typeof item.id === "string" &&
        item.studentId === demoFeeStudent.id &&
        Number.isSafeInteger(item.amount) &&
        item.amount > 0 &&
        item.amount <= totalDemoFee &&
        typeof item.paidAt === "string" &&
        Number.isFinite(Date.parse(item.paidAt)) &&
        item.status === "demo-paid"
    );
  } catch {
    return [];
  }
}

function formatDate(value: string) {
  return new Intl.DateTimeFormat("en-IN", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "Asia/Kolkata",
  }).format(new Date(value));
}

// ==========================================
// COMPONENT
// ==========================================

interface FeePortalProps {
  mode: "pay" | "history" | "receipt";
}

export default function FeePortal({
  mode,
}: FeePortalProps) {

  const rawPayments = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const payments = useMemo(
    () => parsePayments(rawPayments),
    [rawPayments]
  );

  const [studentId, setStudentId] =
    useState("");

  const [verified, setVerified] =
    useState(false);

  const [amount, setAmount] =
    useState("");

  const [message, setMessage] =
    useState("");

  const [selectedReceipt, setSelectedReceipt] =
    useState("");

  const printRef =
    useRef<HTMLDivElement>(null);

  const paymentLock = useRef(false);

  const totalPaid = payments.reduce(
    (total, payment) => total + payment.amount,
    0
  );

  const pending = Math.max(
    0,
    totalDemoFee - totalPaid
  );

  const receipt =
    payments.find(
      (item) => item.id === selectedReceipt
    ) ?? payments[0] ?? null;

  const inputClass = `
    h-11 w-full min-w-0 rounded-lg
    border border-border bg-background
    px-3 text-sm outline-none
    focus:border-primary
  `;

  // ========================================
  // SEARCH STUDENT
  // ========================================

  const handleSearch = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setMessage("");
    setVerified(false);
    setAmount("");

    if (
      studentId.trim().toUpperCase() !==
      demoFeeStudent.id
    ) {
      setMessage("Demo student not found.");
      return;
    }

    setVerified(true);
  };

  // ========================================
  // SIMULATE FEE PAYMENT
  // ========================================

  const handlePayment = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!verified || paymentLock.current) return;

    setMessage("");

    const paymentAmount = Number(amount);

    if (
      !Number.isSafeInteger(paymentAmount) ||
      paymentAmount <= 0
    ) {
      setMessage("Enter a valid whole-rupee amount.");
      return;
    }

    paymentLock.current = true;

    try {

      // Read latest records before saving.

      const currentPayments = parsePayments(
        localStorage.getItem(FEE_STORAGE_KEY) ?? "[]"
      );

      const currentPaid = currentPayments.reduce(
        (total, item) => total + item.amount,
        0
      );

      const currentPending = Math.max(
        0,
        totalDemoFee - currentPaid
      );

      if (paymentAmount > currentPending) {
        setMessage(
          "Payment amount cannot exceed the pending fee."
        );

        return;
      }

      const newPayment: FeePayment = {
        id: `DEMO-${crypto.randomUUID()}`,
        studentId: demoFeeStudent.id,
        amount: paymentAmount,
        paidAt: new Date().toISOString(),
        status: "demo-paid",
      };

      localStorage.setItem(
        FEE_STORAGE_KEY,
        JSON.stringify([
          newPayment,
          ...currentPayments,
        ])
      );

      window.dispatchEvent(
        new Event(STORAGE_EVENT)
      );

      setAmount("");
      setSelectedReceipt(newPayment.id);

      setMessage(
        "Demo payment recorded successfully. No money was deducted."
      );

    } catch {

      setMessage(
        "Unable to save demo payment in this browser."
      );

    } finally {

      paymentLock.current = false;

    }
  };

  // ========================================
  // PRINT ONLY RECEIPT
  // ========================================

  const handlePrint = () => {

    if (!printRef.current) return;

    const printWindow = window.open(
      "",
      "_blank",
      "width=800,height=700"
    );

    if (!printWindow) {
      setMessage("Please allow pop-ups to print.");
      return;
    }

    printWindow.opener = null;

    const doc = printWindow.document;

    doc.title = "Demo Fee Receipt";

    const style = doc.createElement("style");

    style.textContent = `
      @page {
        size: A4;
        margin: 15mm;
      }

      * {
        box-sizing: border-box;
      }

      body {
        margin: 0;
        font-family: Arial, sans-serif;
        color: #222;
        font-size: 13px;
      }

      .receipt-print {
        max-width: 750px;
        margin: 0 auto;
        border: 1px solid #164e3c;
        padding: 22px;
      }

      header {
        text-align: center;
        border-bottom: 2px solid #164e3c;
        padding-bottom: 15px;
      }

      h2, h3 {
        color: #164e3c;
        margin: 8px 0;
      }

      dl {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 18px;
        margin: 22px 0;
      }

      dt {
        color: #666;
        font-size: 11px;
      }

      dd {
        margin: 4px 0 0;
        font-weight: bold;
        overflow-wrap: anywhere;
      }

      footer {
        border-top: 1px solid #ccc;
        padding-top: 14px;
        font-size: 12px;
      }
    `;

    doc.head.appendChild(style);

    doc.body.appendChild(
      printRef.current.cloneNode(true)
    );

    printWindow.focus();
    printWindow.print();
  };

  return (
    <div className="mx-auto max-w-4xl space-y-4">

      {/* Demo Notice */}

      <div className="
        flex items-start gap-2 rounded-lg
        border border-secondary/30
        bg-[#fcf5e1] p-3
      ">

        <Info size={17} className="shrink-0 text-primary" />

        <p className="text-xs leading-5 text-gray-600">
          Demo only. No real payment is processed.
          Transactions are stored in this browser.
        </p>

      </div>

      {/* ==================================
          PAYMENT MODE
      ================================== */}

      {mode === "pay" && (
        <>

          <section className="
            rounded-xl border border-border
            bg-surface p-4 sm:p-5
          ">

            <h2 className="mb-3 font-serif text-xl font-bold text-primary">
              Search Student
            </h2>

            <form
              onSubmit={handleSearch}
              className="flex flex-col gap-2 sm:flex-row"
            >

              <input
                type="text"
                aria-label="Student ID"
                required
                value={studentId}
                onChange={(event) => {
                  setStudentId(event.target.value);
                  setVerified(false);
                  setMessage("");
                }}
                placeholder="Enter Student ID / Roll Number"
                className={inputClass}
              />

              <button
                type="submit"
                className="
                  flex min-h-11 shrink-0
                  items-center justify-center
                  gap-2 rounded-lg bg-primary
                  px-4 text-sm font-semibold
                  text-white
                "
              >

                <Search size={17} />

                Search

              </button>

            </form>

            <p className="mt-2 text-xs text-gray-500">
              Demo Student ID: DEMO-001
            </p>

          </section>

          {verified && (

            <>

              {/* Student Information */}

              <section className="rounded-xl border border-border bg-surface p-4">

                <h3 className="font-semibold text-primary">
                  {demoFeeStudent.name}
                </h3>

                <p className="mt-1 text-xs text-gray-500">
                  {demoFeeStudent.id} | {demoFeeStudent.className}
                </p>

                <p className="mt-1 text-xs text-gray-500">
                  Session: {demoFeeStudent.academicSession}
                </p>

              </section>

              {/* Fee Summary */}

              <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">

                {[
                  {
                    label: "Total Fees",
                    value: totalDemoFee,
                    color: "text-primary",
                  },
                  {
                    label: "Paid Fees",
                    value: totalPaid,
                    color: "text-green-700",
                  },
                  {
                    label: "Pending Fees",
                    value: pending,
                    color: "text-red-700",
                  },
                ].map((item) => (

                  <article
                    key={item.label}
                    className="
                      rounded-xl border border-border
                      bg-surface p-3
                      last:col-span-2
                      sm:last:col-span-1
                    "
                  >

                    <p className="text-xs text-gray-500">
                      {item.label}
                    </p>

                    <p className={`mt-2 text-xl font-bold ${item.color}`}>
                      {formatFee(item.value)}
                    </p>

                  </article>

                ))}

              </div>

              {/* Fee Breakdown */}

              <section className="rounded-xl border border-border bg-surface p-4">

                <h3 className="mb-3 font-serif text-lg font-bold text-primary">
                  Fee Breakdown
                </h3>

                <dl className="divide-y divide-border">

                  {demoFeeBill.items.map((item) => (

                    <div
                      key={item.id}
                      className="flex items-center justify-between gap-3 py-2.5 text-sm"
                    >

                      <dt>{item.title}</dt>

                      <dd className="font-semibold text-primary">
                        {formatFee(item.amount)}
                      </dd>

                    </div>

                  ))}

                </dl>

              </section>

              {/* Payment Form */}

              {pending > 0 ? (

                <form
                  onSubmit={handlePayment}
                  className="space-y-3 rounded-xl border border-border bg-surface p-4"
                >

                  <h3 className="font-serif text-lg font-bold text-primary">
                    Demo Payment
                  </h3>

                  <label className="block">

                    <span className="mb-2 block text-xs font-medium">
                      Payment Amount (₹)
                    </span>

                    <input
                      type="number"
                      required
                      min="1"
                      max={pending}
                      step="1"
                      value={amount}
                      onChange={(event) =>
                        setAmount(event.target.value)
                      }
                      placeholder="Enter amount"
                      className={inputClass}
                    />

                  </label>

                  <button
                    type="button"
                    onClick={() =>
                      setAmount(String(pending))
                    }
                    className="text-xs font-semibold text-primary hover:underline"
                  >
                    Pay Full Pending Amount
                  </button>

                  <button
                    type="submit"
                    className="
                      flex min-h-11 w-full
                      items-center justify-center
                      gap-2 rounded-lg bg-primary
                      px-4 text-sm font-semibold
                      text-white
                    "
                  >

                    <Wallet size={18} />

                    Simulate Payment

                  </button>

                </form>

              ) : (

                <div className="rounded-xl border border-green-200 bg-green-50 p-4 text-center">

                  <h3 className="font-bold text-green-700">
                    No Pending Demo Fees
                  </h3>

                  <Link
                    href="/fees/receipt"
                    className="mt-2 inline-block text-sm font-semibold text-primary"
                  >
                    View Fee Receipt
                  </Link>

                </div>

              )}

              {payments.length > 0 && (

                <Link
                  href="/fees/receipt"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
                >
                  <ReceiptText size={17} />

                  View Latest Demo Receipt
                </Link>

              )}

            </>

          )}

        </>
      )}

      {/* ==================================
          PAYMENT HISTORY
      ================================== */}

      {mode === "history" && (

        <section className="rounded-xl border border-border bg-surface p-4">

          <h2 className="mb-4 font-serif text-xl font-bold text-primary">
            Payment History
          </h2>

          {payments.length > 0 ? (

            <div className="space-y-3">

              {payments.map((item) => (

                <article
                  key={item.id}
                  className="
                    flex flex-wrap items-center
                    justify-between gap-3
                    rounded-lg border border-border
                    p-3
                  "
                >

                  <div className="min-w-0">

                    <h3 className="text-sm font-bold text-primary">
                      {formatFee(item.amount)}
                    </h3>

                    <p className="mt-1 text-xs text-gray-500">
                      {formatDate(item.paidAt)}
                    </p>

                    <p className="mt-1 break-all text-[11px] text-gray-500">
                      {item.id}
                    </p>

                  </div>

                  <span className="rounded bg-green-50 px-2 py-1 text-xs font-semibold text-green-700">
                    Demo Paid
                  </span>

                </article>

              ))}

              <Link
                href="/fees/receipt"
                className="inline-block text-sm font-semibold text-primary hover:underline"
              >
                View Fee Receipts
              </Link>

            </div>

          ) : (

            <div className="py-8 text-center">

              <ReceiptText
                size={32}
                className="mx-auto mb-3 text-gray-400"
              />

              <p className="text-sm text-gray-500">
                No payment history available.
              </p>

              <Link
                href="/fees/pay"
                className="mt-3 inline-block text-sm font-semibold text-primary"
              >
                Make Demo Payment
              </Link>

            </div>

          )}

        </section>

      )}

      {/* ==================================
          FEE RECEIPT
      ================================== */}

      {mode === "receipt" && (

        <>

          {receipt ? (

            <>

              <label className="block rounded-lg border border-border bg-surface p-3">

                <span className="mb-2 block text-xs font-semibold text-primary">
                  Select Transaction
                </span>

                <select
                  value={receipt.id}
                  onChange={(event) =>
                    setSelectedReceipt(event.target.value)
                  }
                  className={inputClass}
                >

                  {payments.map((item) => (

                    <option
                      key={item.id}
                      value={item.id}
                    >
                      {formatDate(item.paidAt)} — {formatFee(item.amount)}
                    </option>

                  ))}

                </select>

              </label>

              <section className="overflow-hidden rounded-xl border border-border bg-white">

                <div
                  ref={printRef}
                  className="receipt-print p-4 sm:p-6"
                >

                  <header className="border-b border-border pb-4 text-center">

                    <h2
                      lang="ur"
                      dir="rtl"
                      className="text-xl font-bold text-primary"
                    >
                      مکتب حنفیہ رضویہ
                    </h2>

                    <h2 className="mt-2 font-serif text-lg font-bold text-primary sm:text-xl">
                      MAKTAB HANFIA RAZWIA
                    </h2>

                    <h3 className="mt-3 text-sm font-bold">
                      FEE RECEIPT
                    </h3>

                    <p className="mt-2 text-xs font-bold text-amber-700">
                      DEMO — NOT AN OFFICIAL PAYMENT RECEIPT
                    </p>

                  </header>

                  <dl className="my-5 grid grid-cols-2 gap-4">

                    {[
                      {
                        label: "Student Name",
                        value: demoFeeStudent.name,
                      },
                      {
                        label: "Student ID",
                        value: receipt.studentId,
                      },
                      {
                        label: "Class",
                        value: demoFeeStudent.className,
                      },
                      {
                        label: "Academic Session",
                        value: demoFeeStudent.academicSession,
                      },
                      {
                        label: "Receipt Number",
                        value: receipt.id,
                      },
                      {
                        label: "Payment Date",
                        value: formatDate(receipt.paidAt),
                      },
                      {
                        label: "Amount Paid",
                        value: formatFee(receipt.amount),
                      },
                      {
                        label: "Payment Status",
                        value: "Demo Paid",
                      },
                    ].map((item) => (

                      <div key={item.label} className="min-w-0">

                        <dt className="text-xs text-gray-500">
                          {item.label}
                        </dt>

                        <dd className="mt-1 break-words text-xs font-semibold text-primary sm:text-sm">
                          {item.value}
                        </dd>

                      </div>

                    ))}

                  </dl>

                  <footer className="border-t border-border pt-4 text-xs leading-5 text-gray-500">

                    This is a simulated transaction.
                    No actual payment has been received.

                  </footer>

                </div>

                <div className="border-t border-border bg-background p-3">

                  <button
                    type="button"
                    onClick={handlePrint}
                    className="
                      flex min-h-11 w-full
                      items-center justify-center
                      gap-2 rounded-lg bg-primary
                      px-4 text-sm font-semibold
                      text-white
                    "
                  >

                    <Printer size={18} />

                    Print / Save as PDF

                  </button>

                </div>

              </section>

            </>

          ) : (

            <div className="rounded-xl border border-border bg-surface py-8 text-center">

              <ReceiptText
                size={32}
                className="mx-auto mb-3 text-primary"
              />

              <h3 className="font-semibold text-primary">
                No Receipt Available
              </h3>

              <Link
                href="/fees/pay"
                className="mt-3 inline-block text-sm font-semibold text-primary"
              >
                Make Demo Payment
              </Link>

            </div>

          )}

        </>

      )}

      {/* Feedback Message */}

      {message && (

        <div
          role="status"
          className="
            rounded-lg border
            border-secondary/30
            bg-[#fcf5e1] p-3
            text-sm text-primary
          "
        >
          {message}
        </div>

      )}

    </div>
  );
}