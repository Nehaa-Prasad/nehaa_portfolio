export interface EducationItem {
  degree: string;
  institution: string;
  location: string;
  period: string;
  score: string;
  scoreLabel: string;
  highlights: string[];
}

export const educationData: EducationItem = {
  degree: "B.E. Information Science and Engineering",
  institution: "Global Academy of Technology",
  location: "Bangalore, India",
  period: "2022 – 2026",
  score: "9.43 / 10",
  scoreLabel: "CGPA",
  highlights: [
    "Information Science Engineering specialization with emphasis on software engineering, database systems, web development, and algorithms.",
    "Maintained an exceptional academic record with a cumulative CGPA of 9.43 / 10.",
    "Engineered capstone team projects in AI multi-agent health systems and full-stack web applications."
  ]
};
