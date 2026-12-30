// ==========================================
// FEE TYPES
// ==========================================

export interface FeeItem {
  id: string;
  title: string;
  amount: number;
  frequency: string;
}

export interface FeePayment {
  id: string;
  studentId: string;
  amount: number;
  paidAt: string;
  status: "demo-paid";
}

// ==========================================
// DEMO STUDENT
// ==========================================

export const demoFeeStudent = {
  id: "DEMO-001",
  name: "Sample Student",
  guardianName: "Sample Guardian",
  className: "Nazra Quran - Demo",
  academicSession: "2026-27",
};

// ==========================================
// SAMPLE FEE STRUCTURE
// ==========================================

export const feeStructure: FeeItem[] = [
  {
    id: "registration",
    title: "Registration Fee",
    amount: 200,
    frequency: "One Time",
  },
  {
    id: "admission",
    title: "Admission Fee",
    amount: 1000,
    frequency: "One Time",
  },
  {
    id: "tuition",
    title: "Tuition Fee",
    amount: 500,
    frequency: "Monthly",
  },
  {
    id: "examination",
    title: "Examination Fee",
    amount: 300,
    frequency: "Per Examination",
  },
  {
    id: "hostel",
    title: "Hostel Fee",
    amount: 1000,
    frequency: "If Applicable",
  },
  {
    id: "mess",
    title: "Mess Fee",
    amount: 1500,
    frequency: "If Applicable",
  },
];

// ==========================================
// DEMO OUTSTANDING BILL
// ==========================================

export const demoFeeBill = {
  id: "DEMO-BILL-001",

  items: feeStructure.filter((item) =>
    [
      "registration",
      "admission",
      "tuition",
      "examination",
    ].includes(item.id)
  ),
};

export const totalDemoFee =
  demoFeeBill.items.reduce(
    (total, item) => total + item.amount,
    0
  );

// ==========================================
// FEE SERVICES
// ==========================================

export const feeServices = [
  {
    id: "structure",
    title: "Fee Structure",
    description: "Explore applicable fee categories.",
    href: "/fees/structure",
    icon: "ClipboardList",
  },
  {
    id: "pay",
    title: "Pay Fees",
    description: "Check pending fees and simulate payment.",
    href: "/fees/pay",
    icon: "Wallet",
  },
  {
    id: "history",
    title: "Payment History",
    description: "View demo fee transactions.",
    href: "/fees/history",
    icon: "History",
  },
  {
    id: "receipt",
    title: "Fee Receipt",
    description: "View and print demo fee receipts.",
    href: "/fees/receipt",
    icon: "ReceiptText",
  },
];

// ==========================================
// LOCAL STORAGE KEY
// ==========================================

export const FEE_STORAGE_KEY =
  "hanfia-demo-fee-payments-v1";

// ==========================================
// CURRENCY FORMAT
// ==========================================

export const formatFee = (amount: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    maximumFractionDigits: 0,
  }).format(amount);