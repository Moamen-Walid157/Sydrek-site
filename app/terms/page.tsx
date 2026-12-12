import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { termsPage } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Terms and conditions",
  description: termsPage.description,
  alternates: { canonical: "/terms/" },
  openGraph: {
    title: "Terms and conditions · Sydrek",
    description: termsPage.description,
    url: "/terms/",
  },
};

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow={termsPage.eyebrow}
      title={termsPage.title}
      intro={termsPage.intro}
      updated={termsPage.updated}
      sections={termsPage.sections}
      relatedHref="/refunds"
      relatedLabel="Exchange and refund policy"
    />
  );
}
