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
    title: "Computational Cyber Security",
    issuer: "IGNOU / Uttarakhand Open University",
    date: "Jan 2026",
    summary:
      "Proctored coursework on threat vectors and secure data systems (Score: 71/100, Distinction).",
    verifyUrl: "https://www.linkedin.com/in/pratheeksha-89b02b259",
  },
  {
    title: "Elements of Artificial Intelligence",
    issuer: "University of Helsinki",
    date: "Aug 2025",
    summary:
      "Foundations of probabilistic AI, decision-making agents, and AI ethics.",
    verifyUrl: "https://www.linkedin.com/in/pratheeksha-89b02b259",
  },
  {
    title: "Algorithms & Neural Data Structures",
    issuer: "Infosys Springboard",
    date: "Jan 2025",
    summary:
      "Python data structures and algorithmic foundations for data science workflows.",
    verifyUrl: "https://verify.onwingspan.com",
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
