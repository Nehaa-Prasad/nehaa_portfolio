export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  period: string;
  isCurrent: boolean;
  location: string;
  responsibilities: string[];
  technologies: string[];
}

export const experienceData: ExperienceItem[] = [
  {
    id: "aerial-adventures",
    role: "Backend Developer Intern",
    company: "Aerial Adventures Pvt Ltd",
    period: "Apr 2026 – Present",
    isCurrent: true,
    location: "Bangalore, India",
    responsibilities: [
      "Building backend services and REST APIs using Python and FastAPI.",
      "Working on database integration and application workflow development.",
      "Handling file processing and input validation pipelines.",
      "Contributing to OCR and document-processing features.",
      "Implementing AI-assisted document extraction workflows.",
      "Collaborating using Git-based development and code reviews."
    ],
    technologies: ["Python", "FastAPI", "REST APIs", "SQL", "OCR", "AI Processing", "Git"]
  },
  {
    id: "ai4nocode-labs",
    role: "Full Stack Developer Intern",
    company: "AI4NoCode Labs",
    period: "Jan 2026 – Apr 2026",
    isCurrent: false,
    location: "Bangalore, India",
    responsibilities: [
      "Worked with Django and Flask web frameworks to build modular backend endpoints.",
      "Queried SQL databases to support CRUD application workflows.",
      "Implemented user authentication flows and session management.",
      "Collaborated using Git for version control and sprint issue tracking."
    ],
    technologies: ["Python", "Django", "Flask", "SQL", "REST APIs", "Authentication", "Git"]
  }
];
