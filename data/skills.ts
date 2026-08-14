export interface SkillCategory {
  title: string;
  description: string;
  skills: string[];
}

export const skillsData: SkillCategory[] = [
  {
    title: "Languages",
    description: "Core programming languages for backend logic and systems",
    skills: ["Python", "Java", "SQL", "JavaScript", "TypeScript"]
  },
  {
    title: "Backend",
    description: "Frameworks and RESTful service architectures",
    skills: ["Django", "Flask", "FastAPI", "REST APIs"]
  },
  {
    title: "Frontend",
    description: "Modern UI frameworks and responsive web technologies",
    skills: ["HTML", "CSS", "Next.js", "Flutter", "Tailwind CSS"]
  },
  {
    title: "Databases",
    description: "Relational database engines and cloud platform data stores",
    skills: ["MySQL", "PostgreSQL", "Supabase", "MongoDB"]
  },
  {
    title: "AI / ML",
    description: "Deep learning models, computer vision, and NLP integration",
    skills: ["TensorFlow", "OCR", "NLP", "AI Integration"]
  },
  {
    title: "IoT",
    description: "Embedded hardware and sensor integration",
    skills: ["ESP32"]
  },
  {
    title: "Tools",
    description: "Version control systems and deployment platforms",
    skills: ["Git", "GitHub", "Vercel"]
  }
];
