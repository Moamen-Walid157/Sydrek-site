import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { refundsPage } from "@/lib/legal";

export const metadata: Metadata = {
  title: "Exchange and refund",
  description: refundsPage.description,
  alternates: { canonical: "/refunds/" },
  openGraph: {
    title: "Exchange and refund · Sydrek",
    description: refundsPage.description,
    url: "/refunds/",
  },
};

export default function RefundsPage() {
  return (
    <LegalPage
      eyebrow={refundsPage.eyebrow}
      title={refundsPage.title}
      intro={refundsPage.intro}
      updated={refundsPage.updated}
      sections={refundsPage.sections}
      relatedHref="/terms"
      relatedLabel="Terms and conditions"
    />
  );
}
