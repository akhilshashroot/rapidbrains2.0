import type { ReactNode } from "react";

export type Audience = "companies" | "talent";

/** An article without a path is planned, and shown without a link. */
type Article = { title: string; path?: string };

export type Topic = {
  id: string;
  audience: Audience;
  name: string;
  description: string;
  icon: ReactNode;
  articles: Article[];
};

export const TOPICS: Topic[] = [
  {
    id: "start",
    audience: "companies",
    name: "Getting started",
    description: "Set up your account, share your first brief and see how matching works.",
    icon: (
      <>
        <path d="M5 12h14M13 6l6 6-6 6" />
      </>
    ),
    articles: [
      { title: "Create your account" },
      { title: "Share your first brief" },
      { title: "Invite your team" },
      { title: "How matching works" },
      { title: "Choosing a hiring model", path: "/guides/hiring-models-explained/" },
    ],
  },
  {
    id: "hiring",
    audience: "companies",
    name: "Hiring & interviews",
    description: "Review shortlists, schedule interviews and make offers.",
    icon: (
      <>
        <circle cx="9" cy="8" r="3.5" />
        <path d="M3 20a6 6 0 0 1 12 0" />
        <path d="M16 11l2 2 4-4" />
      </>
    ),
    articles: [
      { title: "Reviewing shortlists and profiles" },
      { title: "Scheduling interviews" },
      { title: "Making an offer" },
      { title: "Requesting a replacement" },
    ],
  },
  {
    id: "team",
    audience: "companies",
    name: "Managing your team",
    description: "Onboarding, timesheets, leave and changing team size.",
    icon: (
      <>
        <circle cx="8" cy="9" r="3" />
        <circle cx="16" cy="9" r="3" />
        <path d="M2 20a6 6 0 0 1 12 0M10 20a6 6 0 0 1 12 0" />
      </>
    ),
    articles: [
      { title: "Onboarding a new hire" },
      { title: "Approving timesheets" },
      { title: "Leave and public holidays" },
      { title: "Scaling your team up or down" },
      { title: "Ending an engagement" },
    ],
  },
  {
    id: "billing",
    audience: "companies",
    name: "Billing & invoices",
    description: "How you are billed, invoices, payment methods and rates.",
    icon: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="2" />
        <path d="M3 10h18M7 15h4" />
      </>
    ),
    articles: [
      { title: "How billing works", path: "/knowledge-base/how-billing-works/" },
      { title: "Downloading invoices" },
      { title: "Payment methods" },
      { title: "Rates and rate changes" },
      { title: "Billing currencies" },
    ],
  },
  {
    id: "legal",
    audience: "companies",
    name: "Contracts & compliance",
    description: "NDA, IP ownership, data protection and contract terms.",
    icon: (
      <>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M9 10h6M9 14h6M9 18h3" />
      </>
    ),
    articles: [
      { title: "NDA and IP assignment" },
      { title: "Data processing and GDPR", path: "/data-processing-agreement/" },
      { title: "Contract terms" },
      { title: "Security and system access" },
    ],
  },
  {
    id: "eor",
    audience: "companies",
    name: "Employ Globally (EOR)",
    description: "Employing people abroad through our Employer of Record service.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </>
    ),
    articles: [
      { title: "Onboarding an EOR employee" },
      { title: "Benefits by country" },
      { title: "Payroll calendar" },
      { title: "Offboarding an employee" },
    ],
  },
  {
    id: "platform",
    audience: "companies",
    name: "Lens AI & platform",
    description: "Search with Lens AI, skill assessments and your candidate pipeline.",
    icon: (
      <>
        <path d="M12 3l2.2 5.3L20 9l-4.4 3.8L17 18.5 12 15.6 7 18.5l1.4-5.7L4 9l5.8-.7z" />
      </>
    ),
    articles: [
      { title: "Using Lens AI search" },
      { title: "Skill assessments" },
      { title: "Your candidate pipeline" },
      { title: "Integrations" },
    ],
  },
  {
    id: "profile",
    audience: "talent",
    name: "Your profile",
    description: "Create a profile that gets you matched to the right roles.",
    icon: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21a8 8 0 0 1 16 0" />
      </>
    ),
    articles: [
      { title: "Creating your profile" },
      { title: "Skills and assessments" },
      { title: "Availability and rates" },
    ],
  },
  {
    id: "apply",
    audience: "talent",
    name: "Applying & interviews",
    description: "Apply for roles, prepare for interviews and accept offers.",
    icon: (
      <>
        <path d="M4 4h16v16H4z" />
        <path d="M8 12l3 3 5-6" />
      </>
    ),
    articles: [
      { title: "How it works for talent", path: "/candidates/how-it-works/" },
      { title: "Applying for roles" },
      { title: "Preparing for interviews" },
      { title: "After you receive an offer" },
    ],
  },
  {
    id: "work",
    audience: "talent",
    name: "Timesheets & leave",
    description: "Log your hours and request time off.",
    icon: (
      <>
        <circle cx="12" cy="12" r="9" />
        <path d="M12 7v5l3 2" />
      </>
    ),
    articles: [
      { title: "Submitting timesheets" },
      { title: "Requesting leave" },
    ],
  },
  {
    id: "paid",
    audience: "talent",
    name: "Getting paid",
    description: "Payment schedule, payment methods and tax documents.",
    icon: (
      <>
        <path d="M12 3v18M16.5 7.5c0-1.7-2-3-4.5-3s-4.5 1.3-4.5 3 2 2.6 4.5 3 4.5 1.3 4.5 3-2 3-4.5 3-4.5-1.3-4.5-3" />
      </>
    ),
    articles: [
      { title: "Payment schedule" },
      { title: "Payment methods" },
      { title: "Tax documents" },
    ],
  },
  {
    id: "tacontract",
    audience: "talent",
    name: "Your contract",
    description: "Your contract, benefits and ending an engagement.",
    icon: (
      <>
        <path d="M6 3h9l3 3v15H6z" />
        <path d="M9 10h6M9 14h6M9 18h3" />
      </>
    ),
    articles: [
      { title: "Your contract" },
      { title: "Candidate benefits", path: "/candidates/benefits/" },
      { title: "Ending an engagement" },
    ],
  },
];
