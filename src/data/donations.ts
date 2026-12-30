// ==========================================
// DONATION TYPES
// ==========================================

export type DonationCategory =
  | "zakat"
  | "sadaqah"
  | "lillah"
  | "student-support"
  | "food-support"
  | "development";

export interface DonationPurpose {
  id: DonationCategory;
  title: string;
  description: string;
}

// ==========================================
// PAGE DATA
// ==========================================

export const donationPageData = {
  title: "Support Our Madarsa",

  description:
    "Support Islamic education, student welfare and the development of MAKTAB HANFIA RAZWIA.",
};

// ==========================================
// DONATION PURPOSES
// ==========================================

export const donationPurposes: DonationPurpose[] = [
  {
    id: "zakat",
    title: "Zakat",
    description:
      "Contact the madarsa about eligible Zakat contributions.",
  },
  {
    id: "sadaqah",
    title: "Sadaqah",
    description:
      "Support charitable and educational initiatives.",
  },
  {
    id: "lillah",
    title: "Lillah",
    description:
      "Contribute towards general institutional needs.",
  },
  {
    id: "student-support",
    title: "Student Support",
    description:
      "Help support students and their educational needs.",
  },
  {
    id: "food-support",
    title: "Food Support",
    description:
      "Contribute towards student meals and welfare.",
  },
  {
    id: "development",
    title: "Madarsa Development",
    description:
      "Support campus development and educational facilities.",
  },
];

// ==========================================
// QUICK DONATION AMOUNTS
// ==========================================

export const donationAmounts = [
  100,
  500,
  1000,
  2000,
  5000,
  10000,
];

// ==========================================
// BANK DETAILS
// ==========================================

export const donationBankDetails = {
  accountHolder:
    process.env.NEXT_PUBLIC_DONATION_ACCOUNT_HOLDER || "",

  bankName:
    process.env.NEXT_PUBLIC_DONATION_BANK_NAME || "",

  accountNumber:
    process.env.NEXT_PUBLIC_DONATION_ACCOUNT_NUMBER || "",

  ifsc:
    process.env.NEXT_PUBLIC_DONATION_IFSC || "",

  branch:
    process.env.NEXT_PUBLIC_DONATION_BRANCH || "",
};

// ==========================================
// UPI DETAILS
// ==========================================

export const donationUpiDetails = {
  upiId:
    process.env.NEXT_PUBLIC_DONATION_UPI_ID || "",
};

// ==========================================
// BANK CONFIGURATION CHECK
// ==========================================

export const isBankConfigured = Boolean(
  donationBankDetails.accountHolder.trim() &&
  donationBankDetails.bankName.trim() &&
  donationBankDetails.accountNumber.trim() &&
  donationBankDetails.ifsc.trim()
);