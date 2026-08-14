export interface Profile {
  name: string;
  headline: string;
  subHeadline: string;
  location: string;
  email: string;
  linkedin: string;
  github: string;
  portfolioUrl: string;
  resumePath: string;
  resumeTitle: string;
  targetRoles: string[];
  summary: string;
  aboutParagraphs: string[];
}

export const profileData: Profile = {
  name: "Nehaa S Prasad",
  headline: "Software Developer | Backend | Full-Stack",
  subHeadline: "Information Science Engineering Graduate | API & Database Services | Web Applications",
  location: "Bangalore, India",
  email: "nehaaprasad786@gmail.com",
  linkedin: "https://linkedin.com/in/nehaa-s-prasad-339406243",
  github: "https://github.com/Nehaa-Prasad",
  portfolioUrl: "https://nehaa-portfolio-theta.vercel.app/",
  resumePath: "/Nehaa_S_Prasad_Resume.pdf",
  resumeTitle: "Software Engineer Resume",
  targetRoles: [
    "Software Developer",
    "Backend Developer",
    "Full Stack Developer"
  ],
  summary: "Information Science Engineering graduate with hands-on experience building backend services, REST APIs, database-driven applications, full-stack web applications, and AI/ML-integrated systems.",
  aboutParagraphs: [
    "I am an Information Science Engineering graduate focused on software development, backend engineering, and full-stack applications.",
    "My hands-on experience includes building REST APIs, working with relational and cloud databases, developing database-driven applications, and exploring AI/ML through practical projects involving deep learning, NLP, and IoT."
  ]
};
