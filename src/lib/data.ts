export type Persona = "ai" | "swe" | "data";

export const personas: { id: Persona; label: string; tagline: string }[] = [
  {
    id: "ai",
    label: "AI Engineer",
    tagline:
      "I design and ship LLM-backed applications — retrieval pipelines, vector search, and answers that stay grounded in real sources.",
  },
  {
    id: "swe",
    label: "Software Engineer",
    tagline:
      "I build full-stack systems end to end, with an emphasis on async APIs, clean data models, and infrastructure that deploys itself.",
  },
  {
    id: "data",
    label: "Data Engineer",
    tagline:
      "I build streaming pipelines that turn messy, high-volume events into something a dashboard — or a human — can actually trust.",
  },
];

export const profile = {
  name: "Saakshi Rajeev Narayan",
  roleline: "MS in Computer Science, New York University",
  subline: "Former Associate Data Engineer at Shell for 2 years",
  location: "New York, USA",
  email: "saakshi.narayan2201@gmail.com",
  phone: "+1 (447) 253-4286",
  github: "https://github.com/saakshi2001",
  linkedin: "https://www.linkedin.com/in/saakshi-narayan-7a08301a9/",
  about: `I'm one year into my Master's in Computer Science at New York University. Before that, I spent two years at Shell as an Associate Data Engineer, where I shipped real-time notification systems, designed REST APIs, and wired up CI/CD pipelines for an oil & gas opportunity-management platform used across business teams. These days I'm pointed at AI engineering — retrieval-augmented generation, embeddings, vector search — without losing the backend and data-infrastructure instincts that got me here. What I care about most is shipping software that's fast, observable, and doesn't fall over the first time real traffic hits it.`,
};

export type Project = {
  slug: string;
  title: string;
  dates: string;
  blurb: string;
  description: string[];
  stack: string[];
  github?: string;
  personas: Persona[];
  featured?: boolean;
};

export const projects: Project[] = [
  {
    slug: "docquery",
    title: "DocQuery — RAG Document Q&A",
    dates: "Jun 2026",
    blurb: "Ask questions over your own documents and get cited, grounded answers back — not guesses.",
    description: [
      "End-to-end RAG application (FastAPI, React + TypeScript, PostgreSQL with pgvector, Redis) covering the whole retrieval stack: chunking, embedding, vector search, grounding, and answer generation with citations back to source text.",
      "Pipeline ingests PDFs and text, splits them into overlapping 500-token chunks, embeds each with all-MiniLM-L6-v2 (384 dimensions), and retrieves via pgvector cosine similarity scoped per tenant — with a Redis-cached, FAISS-backed fallback path for speed.",
      "Locked down with JWT-based auth and bcrypt password hashing; 35 tests cover auth, retrieval, caching, and tenant isolation, and the whole thing ships as a Docker Compose stack.",
    ],
    stack: ["FastAPI", "React", "TypeScript", "PostgreSQL", "pgvector", "Redis", "FAISS", "JWT", "Docker"],
    github: "https://github.com/saakshi2001/rag-document-chat",
    personas: ["ai", "swe"],
    featured: true,
  },
  {
    slug: "f1-telemetry",
    title: "F1 Telemetry Anomaly Detection & Predictive Maintenance",
    dates: "Mar 2026 – Apr 2026",
    blurb: "A live race-data pipeline that flags tyre wear and pace anomalies before they become a problem.",
    description: [
      "Streaming pipeline (PySpark, Kafka, Spark Structured Streaming, Redis, DuckDB) ingesting lap-by-lap telemetry in near real time, with Kafka replay so failed batches can be reprocessed without losing data.",
      "Engineered tyre-degradation and pace-anomaly signals and scored them with an IsolationForest model to surface risk before it's obvious from lap times alone.",
      "Streamlit dashboards turn the raw signal into something a race engineer could actually read live, with Parquet underneath for fast historical lookups.",
    ],
    stack: ["PySpark", "Kafka", "Spark Structured Streaming", "Redis", "DuckDB", "IsolationForest", "Streamlit"],
    github: "https://github.com/saakshi2001/f1-tyre-degradation-pipeline",
    personas: ["data"],
    featured: true,
  },
  {
    slug: "trello-issue-tracker",
    title: "Trello-Based Issue Tracker",
    dates: "Apr 2026 – May 2026",
    blurb: "A self-contained issue tracker that talks to Trello instead of reinventing a board UI.",
    description: [
      "Component-based Python system built on abstract interfaces (Client, Issue, Board, Member) with a concrete Trello REST API implementation and a ServiceClientAdapter for location transparency — swapping the backend requires zero changes to business logic.",
      "FastAPI service layer with OAuth 1.0a authentication and an auto-generated OpenAPI client; added a Claude/OpenAI-backed AI assistant at /ai/chat with tool-call support for board ops and issue assignment, with per-request LLM switching via X-AI-Provider header.",
      "CircleCI pipeline runs lint (ruff, mypy), pytest with coverage, FastAPI health check, and Terraform infra validation in parallel before deploying to GCP Cloud Run — infrastructure provisioned and versioned with Terraform.",
    ],
    stack: ["FastAPI", "Python", "OAuth 1.0a", "Claude API", "Terraform", "CircleCI", "GCP Cloud Run", "Docker"],
    github: "https://github.com/somadisingh/ospsd-team7-issue-tracker",
    personas: ["swe", "ai"],
  },
];

export type ExperienceItem = {
  slug: string;
  company: string;
  role: string;
  location: string;
  dates: string;
  bullets: string[];
  personas: Persona[];
};

export const experience: ExperienceItem[] = [
  {
    slug: "shell",
    company: "Shell plc",
    role: "Associate Data Engineer",
    location: "Bangalore, India",
    dates: "Aug 2023 – Aug 2025",
    bullets: [
      "Worked on the backend of an opportunity-management platform that helps the oil & gas business turn early-stage prospects into funded ventures.",
      "Built a real-time notification system on Python, FastAPI, and AWS Lambda with SNS/SQS fan-out for concurrent delivery at scale — engagement on the platform went up 40%.",
      "Designed the REST APIs and data schemas (SQLAlchemy) and moved hot paths to async/await in FastAPI to get blocking I/O out of the request cycle.",
      "Led a refactor of a shared codebase across teams that lifted performance metrics by 55%.",
      "Set up GitHub Actions pipelines covering tests, linting, Docker builds, and zero-downtime deploys, with CloudWatch wired in for monitoring — cut mean time to resolution by 30%.",
    ],
    personas: ["ai", "swe", "data"],
  },
  {
    slug: "betterplace-frontend",
    company: "BetterPlace",
    role: "Technical Intern — Frontend Developer",
    location: "Bangalore, India",
    dates: "Dec 2022 – Jun 2023",
    bullets: [
      "Added multi-factor authentication to the enterprise login flow with React, closing a real security gap.",
      "Designed and built an \"Add Client\" onboarding screen that trimmed onboarding time by 20% through a tighter UI flow.",
    ],
    personas: ["swe"],
  },
  {
    slug: "betterplace-backend",
    company: "BetterPlace",
    role: "Technical Intern — Backend Developer",
    location: "Bangalore, India",
    dates: "May 2022 – Jul 2022",
    bullets: [
      "Built a cross-platform push notification system on Firebase to drive engagement and retention.",
      "Designed the schemas and APIs (TypeScript, Nest.js, MongoDB) and cut notification latency by 15% in the process.",
    ],
    personas: ["swe", "data"],
  },
];

export const education = [
  {
    school: "New York University",
    degree: "Master of Science in Computer Science",
    location: "New York, USA",
    dates: "Sep 2025 – Present",
    detail: "GPA: 3.67/4.0",
  },
  {
    school: "Vellore Institute of Technology",
    degree: "Bachelor of Technology in Computer Science and Engineering",
    location: "Vellore, India",
    dates: "Jul 2019 – Jul 2023",
    detail: "GPA: 8.88/10",
  },
];

export type SkillGroup = {
  category: string;
  skills: string[];
  personas: Persona[];
};

export const skillGroups: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "SQL", "Java", "C++", "JavaScript", "TypeScript", "R", "Kotlin"],
    personas: ["ai", "swe", "data"],
  },
  {
    category: "Backend & APIs",
    skills: ["FastAPI", "REST APIs", "SQLAlchemy", "Node.js", "Express.js", "Nest.js"],
    personas: ["swe", "ai"],
  },
  {
    category: "GenAI & ML",
    skills: ["LLMs", "RAG Pipelines", "pgvector", "sentence-transformers", "FAISS", "IsolationForest", "Prompt Engineering"],
    personas: ["ai", "data"],
  },
  {
    category: "Databases & Streaming",
    skills: ["PostgreSQL", "MongoDB", "Kafka", "Redis", "DuckDB"],
    personas: ["data", "swe", "ai"],
  },
  {
    category: "Cloud & DevOps",
    skills: ["AWS Lambda", "AWS S3", "AWS CloudWatch", "Docker", "Terraform", "GitHub Actions", "CI/CD"],
    personas: ["swe", "data"],
  },
  {
    category: "Data & Analytics",
    skills: ["PySpark", "Pandas", "NumPy", "Power BI", "Streamlit"],
    personas: ["data"],
  },
  {
    category: "Frontend",
    skills: ["React.js", "HTML", "CSS"],
    personas: ["swe"],
  },
  {
    category: "AI Tools",
    skills: ["Claude Code", "Microsoft Copilot", "Gemini", "Cursor"],
    personas: ["ai", "swe", "data"],
  },
  {
    category: "Developer Tools & OS",
    skills: ["Git", "Postman", "SwaggerUI", "pgAdmin4", "Linux", "MacOS"],
    personas: ["ai", "swe", "data"],
  },
];

export type Certification = {
  name: string;
  date: string;
  url?: string;
};

export const certifications: Certification[] = [
  {
    name: "JPMorganChase Software Engineering Job Simulation — Forage",
    date: "Jun 2026",
    url: "https://www.theforage.com/completion-certificates/Sj7temL583QAYpHXD/E6McHJDKsQYh79moz_Sj7temL583QAYpHXD_6a3318be0f7bbbb748423f31_1782254599107_completion_certificate.pdf",
  },
  {
    name: "PCAP – Certified Associate Python Programmer",
    date: "Oct 2024",
    url: "https://www.credly.com/badges/17e98ead-2620-41f2-8a66-40c271d48669/public_url",
  },
  {
    name: "Career Essentials in GitHub Professional Certificate",
    date: "Sep 2024",
    url: "https://www.linkedin.com/learning-login/continue?forceAccount=false&authModeName=SAML-2&authUUID=ZshMf93ITqqrzr5GVMribg%3D%3D&redirect=https%3A%2F%2Fwww.linkedin.com%2Flearning%2Fcertificates%2F4e01174abcc23ef9c3e570c7909401b8bdaebd15772782c64f712cbbae9869be",
  },
  {
    name: "MTA: Introduction to Programming Using Python",
    date: "May 2021",
    url: "https://www.credly.com/badges/e75f461e-dac3-4207-a689-c8e5749ff554?source=linked_in_profile",
  },
  {
    name: "R Programming – Johns Hopkins University",
    date: "Sep 2020",
    url: "https://www.linkedin.com/posts/saakshi-narayan-7a08301a9_certificate-activity-6709730340535189504-hplX?utm_source=share&utm_medium=member_desktop&rcm=ACoAADC152gBnTnlLG58Mm1YqCjnwwZ94R3vCYk",
  },
];

export const volunteer = [
  {
    name: "Taught English and math to 5th graders through Teach For India",
    date: "Feb 2021 – Apr 2021",
  },
];
