export interface CertificateEntry {
  title: string;
  issuer: string;
  date: string;
  summary: string;
  verifyUrl?: string;
}

export interface AwardEntry {
  title: string;
  issuer: string;
  year: string;
}

export const CERTIFICATES: CertificateEntry[] = [
  {
    title: "Artificial Intelligence Fundamentals",
    issuer: "IBM SkillsBuild",
    date: "2026",
    summary: "Foundational artificial intelligence training from IBM SkillsBuild.",
    verifyUrl:
      "https://www.credly.com/badges/27da7e5c-c256-49e9-bcc7-3c697197459b",
  },
  {
    title: "Introduction to Cloud Computing",
    issuer: "Infosys Springboard",
    date: "Jul 2026",
    summary:
      "Course completion certificate in cloud computing fundamentals from Infosys Springboard (Issued July 17, 2026).",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    title: "Fundamentals of Information Security",
    issuer: "Infosys Springboard",
    date: "Oct 2026",
    summary:
      "Course completion certificate in information security fundamentals from Infosys Springboard (Issued October 7, 2026).",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    title: "Agentic AI Certified Foundations Associate",
    issuer: "Oracle University",
    date: "Oct 2026",
    summary:
      "Oracle Certified Foundations Associate in Agentic AI, recognized by Oracle Corporation (Valid until Oct 28, 2028 · ID: 332419870AAI26OFA).",
  },
];

export const AWARDS: AwardEntry[] = [
  {
    title: "Outstanding Student Scholar",
    issuer: "NITTE Institute",
    year: "2024",
  },
  {
    title: "Elite Overall Performer",
    issuer: "The Global Point",
    year: "2024",
  },
];
