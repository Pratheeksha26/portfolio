export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  status: string;
  focus: string;
}

export const EDUCATION: EducationEntry[] = [
  {
    degree: "Master of Computer Applications",
    institution:
      "St Aloysius Institute of Management & Information Technology (AIMIT)",
    period: "Expected 05/2027",
    status: "In progress",
    focus: "CGPA: 9.08 · Specialization in AI, ML and Deep Learning",
  },
  {
    degree: "Bachelor of Computer Applications",
    institution: "Nitte Institute of Professional Education",
    period: "05/2025",
    status: "Completed",
    focus: "CGPA: 8.92 · Specialization in Artificial Intelligence",
  },
];
