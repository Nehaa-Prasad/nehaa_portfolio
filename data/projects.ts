export interface ProjectItem {
  slug: string;
  title: string;
  shortDescription: string;
  category: string;
  tags: string[];
  technologies: string[];
  features: string[];
  isTeamProject?: boolean;
  myContribution?: string;
  overview: string;
  problem: string;
  solution: string;
  architectureFlow: string[];
  whatILearned: string[];
  challenges: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projectsData: ProjectItem[] = [
  {
    slug: "smart-bookmark-app",
    title: "Smart Bookmark App",
    shortDescription: "Full-stack bookmark management application with authentication, search, CRUD operations, and real-time updates.",
    category: "Full Stack",
    tags: ["Full Stack", "Web"],
    technologies: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS"],
    features: [
      "Google OAuth 2.0 authentication flow",
      "Full bookmark CRUD (Create, Read, Update, Delete) operations",
      "Real-time search and instant tag filtering",
      "Real-time database updates across active sessions",
      "Relational database schema integration with PostgreSQL",
      "Clean, fully responsive UI built with Tailwind CSS",
      "Vercel production deployment"
    ],
    isTeamProject: false,
    overview: "Full-stack bookmark management application featuring Google authentication, real-time query execution, and PostgreSQL database storage.",
    problem: "Developers and users frequently lose track of valuable technical resources and documentation scattered across multiple browser sessions.",
    solution: "Engineered a centralized web application backed by Supabase and PostgreSQL that enables secure Google authentication, fast query execution, and real-time state synchronization.",
    architectureFlow: [
      "Next.js App Router (Frontend UI & Server Components)",
      "Supabase Auth Service (Google OAuth Token Flow)",
      "Supabase Client & PostgreSQL Database (Data Layer)",
      "State Management (Real-Time Subscriptions & Local Search Filters)",
      "Vercel Edge Network (Deployment Platform)"
    ],
    whatILearned: [
      "Configuring OAuth authentication flows using Supabase and Next.js App Router.",
      "Structuring PostgreSQL relational tables and implementing database CRUD operations.",
      "Handling real-time state updates and client-side reactive search filtering."
    ],
    challenges: [
      "Ensuring smooth session persistence across server-rendered and client components in Next.js."
    ],
    githubUrl: "https://github.com/Nehaa-Prasad/smart-bookmark-app",
    liveUrl: undefined
  },
  {
    slug: "waffle-tracker",
    title: "Waffle Tracker",
    shortDescription: "Full-stack web application for managing waffle orders, order history, revenue tracking, and sales dashboards.",
    category: "Full Stack / Backend",
    tags: ["Full Stack", "Backend"],
    technologies: ["Next.js", "JavaScript", "Tailwind CSS", "MongoDB Atlas", "REST/API Routes"],
    features: [
      "Order entry and real-time status management workflow",
      "Customer record and order history tracking",
      "Daily sales management and financial recording",
      "Interactive revenue and order analytics dashboards",
      "Date-based editing controls for operational safety",
      "Responsive point-of-sale layout for tablet and desktop"
    ],
    isTeamProject: false,
    overview: "Full-stack web application for managing waffle shop operations, order fulfillment, customer history, and revenue analytics.",
    problem: "Small food service outlets often experience delays and errors when managing orders and computing end-of-day sales manually.",
    solution: "Built a responsive web dashboard that aggregates orders, automates sales totals, and provides date-based editing controls to maintain audit accuracy.",
    architectureFlow: [
      "User Interface (Next.js Dashboard Components)",
      "Order Management Engine (CRUD & Status State Machine)",
      "Database Layer (MongoDB Atlas Store)",
      "Revenue Aggregator (Date-based calculation handlers)"
    ],
    whatILearned: [
      "Building multi-tab operational dashboards with intuitive navigation.",
      "Managing complex client state for real-time calculations and date-restricted forms.",
      "Connecting Next.js API routes with MongoDB Atlas storage."
    ],
    challenges: [
      "Maintaining state accuracy when editing historical date-based order logs."
    ],
    githubUrl: "https://github.com/Nehaa-Prasad/waffle-tracker",
    liveUrl: undefined
  },
  {
    slug: "speech-enhancement-deep-learning",
    title: "Speech Enhancement using Deep Learning",
    shortDescription: "Deep learning project using a denoising autoencoder to reduce background noise from speech signals.",
    category: "AI / ML",
    tags: ["AI / ML", "Python"],
    technologies: ["Python", "TensorFlow", "Deep Learning", "Librosa", "NumPy", "Matplotlib"],
    features: [
      "Synthetic noisy speech sample generation pipeline",
      "Denoising Autoencoder neural network model architecture",
      "Model training on spectral audio features",
      "Clean speech signal reconstruction",
      "Enhanced audio file (.wav) generation",
      "Waveform visualization and audio comparison plots"
    ],
    isTeamProject: false,
    overview: "Deep learning speech enhancement system that trains a Denoising Autoencoder in TensorFlow to isolate clean speech from noisy audio signals.",
    problem: "Acoustic background noise reduces clarity and speech intelligibility in digital communications and voice recognition systems.",
    solution: "Designed and trained a Denoising Autoencoder in TensorFlow that learns spectral mappings from noisy inputs to clean audio targets.",
    architectureFlow: [
      "Input Audio Signal (.wav)",
      "Noise Addition Pipeline (Synthetic Corrupted Speech)",
      "Spectral Feature Preprocessing (Librosa / Spectrograms)",
      "Denoising Autoencoder Neural Network (TensorFlow Training)",
      "Enhanced Audio Output Generation & Waveform Visualization"
    ],
    whatILearned: [
      "Preprocessing acoustic audio signals using Librosa for deep learning inputs in Python.",
      "Building and training Denoising Autoencoders using TensorFlow.",
      "Visualizing spectral waveforms to compare noisy vs enhanced signals."
    ],
    challenges: [
      "Tuning network depth to reduce background noise while preserving acoustic speech formants."
    ],
    githubUrl: "https://github.com/Nehaa-Prasad/SpeechEnhancement_DL",
    liveUrl: undefined
  },
  {
    slug: "healthmate-ai-monitoring",
    title: "HealthMate — Multi-Agent AI Health Monitoring System",
    shortDescription: "Multi-agent healthcare monitoring system combining AI/NLP components, IoT sensor data, backend processing, and a Streamlit dashboard.",
    category: "AI / ML + IoT",
    tags: ["AI / ML", "IoT", "Team Academic Project"],
    technologies: ["Python", "Flask", "Streamlit", "ESP32", "IoT", "NLP", "NLTK", "TextBlob", "Redis", "WebSockets"],
    features: [
      "Continuous health monitoring agent",
      "Hardware fall detection using ESP32 & accelerometer sensors",
      "Medication and activity reminder agent",
      "Emergency alert notification dispatch via WebSockets",
      "Cognitive health evaluation and NLP sentiment analysis",
      "Emotional wellbeing assessment module"
    ],
    isTeamProject: true,
    myContribution: "IoT integration and sensor-side development.",
    overview: "Academic major team project combining multi-agent AI modules and ESP32 IoT sensors to monitor physical and emotional wellbeing in elderly individuals.",
    problem: "Elderly individuals living independently face safety hazards such as fall injuries, missed medication schedules, and cognitive isolation.",
    solution: "The team developed an integrated system coupling ESP32 hardware sensors with backend AI agents that coordinate fall alerts, reminders, and health tracking in real-time.",
    architectureFlow: [
      "Hardware Telemetry (ESP32 Sensor Telemetry)",
      "Real-Time Data Backbone (WebSockets & Redis Pub/Sub)",
      "Backend Agent Coordinator (Flask Services)",
      "Multi-Agent AI Modules (Fall Detection, Reminder, Emergency, Cognitive NLP)",
      "User Interface (Streamlit Dashboard)"
    ],
    whatILearned: [
      "Engineering sensor-side telemetry and IoT hardware integration.",
      "Communicating sensor streams with backend microservices.",
      "Collaborating within a multi-developer capstone project team."
    ],
    challenges: [
      "Synchronizing real-time sensor streams with asynchronous backend event loops."
    ],
    githubUrl: "https://github.com/Nehaa-Prasad/multi_agent_healthcare_system",
    liveUrl: undefined
  },
  {
    slug: "agri-direct",
    title: "Agri Direct",
    shortDescription: "Django-based digital marketplace connecting farmers and consumers for agricultural produce.",
    category: "Backend / Full Stack",
    tags: ["Backend", "Full Stack", "Team Academic Project"],
    technologies: ["Django", "Python", "SQL", "HTML/CSS", "REST APIs"],
    features: [
      "Role-based farmer and consumer accounts",
      "Authentication and session management",
      "Relational SQL database integration via Django ORM",
      "Farmer produce cataloging and product management",
      "Direct consumer inquiry workflow"
    ],
    isTeamProject: true,
    myContribution: "Frontend development and some backend development.",
    overview: "Django-powered digital marketplace connecting agricultural producers directly with consumers to eliminate intermediary markups.",
    problem: "Middlemen in agricultural supply chains increase end-consumer prices while reducing profit margins for local farmers.",
    solution: "Built a web platform utilizing Django and SQL databases to enable direct farmer listings, produce cataloging, and consumer inquiries.",
    architectureFlow: [
      "Client Browser Request",
      "Django Routing & View Functions",
      "Authentication & Role-Based Access Control",
      "Django ORM Models <-> SQL Database",
      "Rendered Views & Response Payloads"
    ],
    whatILearned: [
      "Developing web interfaces and backend views within Django MVT architecture.",
      "Implementing user authentication and role-based permissions.",
      "Collaborating on Django project structure in a team environment."
    ],
    challenges: [
      "Structuring relational database schemas to handle product listing categories cleanly."
    ],
    githubUrl: "https://github.com/ananyakshv/Agri-Direct",
    liveUrl: undefined
  }
];
