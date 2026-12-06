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
    title: "AI & Neural Process Fundamentals",
    issuer: "IBM",
    date: "Jan 2026",
    summary:
      "Supervised learning architectures, neural network workflows, and applied NLP.",
    // TODO(pratheeksha): Confirm full Credly badge UUID (this URL looks truncated)
    verifyUrl: "https://www.credly.com/badges/27da7e5c-c256-",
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
