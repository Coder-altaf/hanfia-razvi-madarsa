
import type { Metadata } from "next";

import GuidelinesHero from "@/features/admissions/components/GuidelinesHero";
import EligibilitySection from "@/features/admissions/components/EligibilitySection";
import DocumentChecklist from "@/features/admissions/components/DocumentChecklist";
import AdmissionFeeInfo from "@/features/admissions/components/AdmissionFeeInfo";
import AdmissionRules from "@/features/admissions/components/AdmissionRules";
import AdmissionFAQ from "@/features/admissions/components/AdmissionFAQ";
import AdmissionDocuments from "@/features/admissions/components/AdmissionDocuments";
import AdmissionCTA from "@/features/admissions/components/AdmissionCTA";

export const metadata: Metadata = {
  title: "Admission Guidelines | MAKTAB HANFIA RAZWIA",

  description:
    "Learn about admission eligibility, document requirements, fees, instructions and frequently asked questions.",
};

export default function AdmissionGuidelinesPage() {
  return (
    <>
      <GuidelinesHero />

      <EligibilitySection />

      <DocumentChecklist />

      <AdmissionFeeInfo />

      <AdmissionRules />

      <AdmissionFAQ />

      <AdmissionDocuments />

      <AdmissionCTA />
    </>
  );
}
