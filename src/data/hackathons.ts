export interface HackathonEntry {
  name: string;
  organizer: string;
  year?: string; // TODO(pratheeksha): Confirm exact year for each hackathon
  result: string;
  projectTitle: string;
  summary: string;
  highlights: string[];
  link?: string;
}

export const HACKATHONS: HackathonEntry[] = [
  {
    name: "CodeSprint (32-hour hackathon)",
    organizer: "St. Aloysius University",
    result: "Top 5 Finalist",
    projectTitle: "Salus",
    summary:
      "Built a healthcare retrieval chatbot with GPT-backed symptom guidance and hospital location mapping.",
    highlights: ["Healthcare RAG", "Hospital mapping"],
    link: "https://github.com/Pratheeksha26/Salus",
  },
  {
    name: "CodeSprint (32-hour hackathon)",
    organizer: "St. Aloysius University · Team Ciphera",
    result: "Participant",
    projectTitle: "Food Connect",
    summary:
      "Built a surplus food redistribution platform matching donors with nearby NGOs in real time.",
    highlights: ["NGO matching", "Logistics workflow"],
    link: "https://github.com/Parvathi2008/ciphera-CS01SW-",
  },
  {
    name: "MSME Hackathon",
    organizer: "Ministry of MSME, Govt. of India",
    result: "Phase 2 Finalist (Bangalore)",
    projectTitle: "Public Transport Safety CV",
    summary:
      "Cleared nationwide Phase 1 screening and represented at Phase 2 in Bangalore with a real-time face detection prototype for public transport safety.",
    highlights: ["Real-time face detection", "Stream ingestion", "Alert matching"],
  },
];
