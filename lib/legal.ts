import { site } from "@/lib/site";

export type LegalSection = {
  title: string;
  paragraphs: string[];
  bullets?: string[];
};

export const termsPage = {
  eyebrow: "Legal",
  title: "Terms and conditions",
  description: "The rules for using the Sydrek website and engaging us for software work.",
  updated: "12 December 2026",
  intro:
    "These terms apply when you browse sydrek.com, use our free tools, or start a project with Sydrek. By using the site or confirming a proposal, you agree to them.",
  sections: [
    {
      title: "Who we are",
      paragraphs: [
        `Sydrek (“we”, “us”) is a software studio based in ${site.address}. We design and build websites, landing pages, CRMs, ERPs, dashboards, LMS and CMS platforms, mobile apps, and related automation.`,
        `Questions about these terms: ${site.email}.`,
      ],
    },
    {
      title: "Using this website",
      paragraphs: [
        "You may browse the site and use the free tools for personal or business evaluation. Do not misuse the site, attempt to disrupt it, scrape it at scale without permission, or use our tools for unlawful or harmful purposes.",
        "Content on the site — text, design, brand marks, and sample work — belongs to Sydrek or its clients. You may not copy it for another commercial site without written permission.",
      ],
    },
    {
      title: "Free tools",
      paragraphs: [
        "Tools such as estimates, readiness checks, and background removal are provided as-is for convenience. Results are indicative, not a binding quote, legal advice, or guarantee of outcome.",
        "Do not upload content you do not have rights to process. We are not responsible for files you submit through browser-side tools that run on your device.",
      ],
    },
    {
      title: "Project engagements",
      paragraphs: [
        "Paid work starts only after we agree scope, price, and sequence in writing (proposal, statement of work, or email confirmation). That document sits beside these terms and controls if there is a conflict on price, deliverables, or timeline.",
        "You confirm you have authority to approve the project and that materials you provide (content, data, brand assets, access) are yours to share.",
      ],
      bullets: [
        "We deliver against the agreed first slice and milestones.",
        "Changes outside the agreed scope are quoted before work continues.",
        "You give timely feedback and access so the schedule can hold.",
      ],
    },
    {
      title: "Fees and payment",
      paragraphs: [
        "Fees, deposits, and milestone payments are set in the proposal. Work may pause if an invoice stays unpaid past the stated due date.",
        "Unless the proposal says otherwise, prices are in the currency named in the proposal and exclude bank fees charged by your provider.",
      ],
    },
    {
      title: "Intellectual property",
      paragraphs: [
        "Until invoices for a milestone are paid, Sydrek retains rights in the work for that milestone. After payment for a delivered milestone, you own the custom deliverables for that milestone, excluding our pre-existing tools, libraries, and methods.",
        "We may show non-confidential work in our portfolio unless the proposal says otherwise. Confidential data and credentials stay private.",
      ],
    },
    {
      title: "Warranties and liability",
      paragraphs: [
        "We build with care and professional skill. The site and free tools are provided without warranty of uninterrupted or error-free operation.",
        "To the fullest extent allowed by law, Sydrek is not liable for indirect, incidental, or consequential losses, or for loss of profit, data, or business opportunity. Our total liability for a paid engagement is limited to the fees you paid us for that engagement in the three months before the claim.",
      ],
    },
    {
      title: "Cancellation and refunds",
      paragraphs: [
        "Project cancellation, exchanges of scope, and refunds are covered in our Exchange and refund policy. That policy forms part of these terms for paid work.",
      ],
    },
    {
      title: "Governing law",
      paragraphs: [
        `These terms are governed by the laws of Egypt. Courts in Cairo have exclusive jurisdiction, unless a written proposal names another venue.`,
      ],
    },
    {
      title: "Changes",
      paragraphs: [
        "We may update these terms on this page. The “Last updated” date shows the current version. Continued use of the site after a change means you accept the updated terms for site use; active projects keep the terms in force when that project was confirmed, unless both sides agree otherwise.",
      ],
    },
  ] satisfies LegalSection[],
} as const;

export const refundsPage = {
  eyebrow: "Legal",
  title: "Exchange and refund",
  description: "How Sydrek handles deposits, cancellations, scope changes, and refunds for software projects.",
  updated: "12 December 2026",
  intro:
    "Sydrek sells services, not physical goods. “Exchange” here means adjusting scope or swapping a planned deliverable for another of equal value. “Refund” means returning money already paid, when the rules below allow it.",
  sections: [
    {
      title: "Scope of this policy",
      paragraphs: [
        "This policy covers paid studio work: websites, apps, CRMs, ERPs, dashboards, and related services agreed in a proposal. It does not cover free tools on sydrek.com, third-party licences, domain or hosting fees paid to other vendors, or work already accepted and live in production unless we agree otherwise in writing.",
      ],
    },
    {
      title: "Before work starts",
      paragraphs: [
        "If you cancel after paying a deposit but before we begin the agreed first slice, we refund the unused deposit minus any non-recoverable costs already incurred with your written approval (for example purchased licences or third-party setup).",
        "Requests must be sent to our email within seven (7) days of the deposit payment, and before kickoff work has started.",
      ],
    },
    {
      title: "During a project",
      paragraphs: [
        "Once a milestone has started, fees for completed and accepted work are not refundable. For an open milestone that is only partly done, we invoice for time and materials already delivered at the rates in the proposal, and refund any unused prepaid balance for that milestone.",
        "If Sydrek cancels a project for reasons other than your breach (unpaid invoices, withheld access, or unlawful requests), we refund prepaid amounts for work not yet delivered.",
      ],
    },
    {
      title: "Exchanges and scope changes",
      paragraphs: [
        "You may ask to exchange one agreed deliverable for another of similar effort before that deliverable is built. We confirm the swap in writing. If the new item costs more, the difference is billed; if it costs less, the difference can be applied to a later milestone or refunded at your choice when that milestone would have been paid.",
        "Major pivots (new product, new platform, or rewritten brief) are treated as a change order, not a free exchange.",
      ],
    },
    {
      title: "Accepted deliverables",
      paragraphs: [
        "A milestone is accepted when you approve it in writing, or when five (5) business days pass after delivery without a documented defect list. After acceptance, that milestone is not refundable.",
        "We will fix defects that clearly fall inside the agreed scope of an accepted milestone for a reasonable warranty window named in the proposal (or thirty days if none is named).",
      ],
    },
    {
      title: "How to request a refund or exchange",
      paragraphs: [
        `Email ${site.email} with the project name, invoice or proposal reference, and what you are requesting. We reply within five (5) business days with next steps.`,
        "Approved refunds are returned to the original payment method within fourteen (14) business days where the processor allows it. Bank timelines may add delay outside our control.",
      ],
    },
    {
      title: "Chargebacks",
      paragraphs: [
        "Please contact us before opening a chargeback. We will work from this policy and the proposal. Unfounded chargebacks may pause remaining work and any pending transfers of rights until the dispute is resolved.",
      ],
    },
    {
      title: "Contact",
      paragraphs: [
        `Sydrek · ${site.address}`,
        `Email: ${site.email}`,
      ],
    },
  ] satisfies LegalSection[],
} as const;
