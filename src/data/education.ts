export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: string;
  focus: string;
}

export const EDUCATION: EducationEntry[] = [
  {
    degree: "Master of Computer Applications (MCA)",
    institution: "St. Aloysius Institute of Management (AIMIT)",
    period: "2025 – Present",
    status: "In progress",
    focus: "Specialization in AI & Data Science",
  },
  {
    degree: "Bachelor of Computer Applications (BCA)",
    institution: "NITTE Institute of Professional Education",
    period: "2022 – 2025",
    status: "Completed",
    focus: "Foundations in computer science and software development",
  },
];
