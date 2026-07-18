export const skillPanels = [
  {
    title: "Languages",
    tag: "CORE",
    items: [
      { label: "Python", value: 90 },
      { label: "JavaScript", value: 85 },
      { label: "TypeScript", value: 75 },
    ],
  },
  {
    title: "Full stack",
    tag: "BUILD",
    items: [
      { label: "FastAPI", value: 90 },
      { label: "React / Next.js", value: 85 },
      { label: "Django / Flask", value: 80 },
    ],
  },
  {
    title: "AI / ML",
    tag: "RAG",
    items: [
      { label: "LangChain", value: 85 },
      { label: "FAISS / RAG", value: 80 },
      { label: "Groq / LLaMA", value: 75 },
    ],
  },
  {
    title: "Database & infra",
    tag: "OPS",
    items: [
      { label: "PostgreSQL / MySQL", value: 80 },
      { label: "Git / REST APIs", value: 90 },
      { label: "JWT / Auth", value: 75 },
    ],
  },
  {
    title: "Tools & automation",
    tag: "SHIP",
    items: [
      { label: "Docker", value: 65 },
      { label: "Postman", value: 85 },
      { label: "VS Code / CLI", value: 90 },
    ],
  },
  {
    title: "CS fundamentals",
    tag: "THEORY",
    items: [
      { label: "DSA", value: 80 },
      { label: "OOP & System Design", value: 75 },
      { label: "DBMS", value: 82 },
    ],
  },
];

export const projects = [
  {
    title: "AeroLedger",
    featured: true,
    description:
      "Full-stack aviation vendor SLA management system. Designed a RAG pipeline for automated SLA clause extraction and breach detection. Resolved a critical cross-vendor data bleed bug via dynamic vendor discovery and fuzzy-matched filtered retrieval.",
    tech: ["FastAPI", "React", "Vite", "LangChain", "FAISS", "Groq"],
  },
  {
    title: "Buzzwala",
    description:
      "Full-stack bus tracking web app with GPS/Maps API integration. Real-time location tracking and smart scheduling to cut commuter wait times.",
    tech: ["Django", "Python", "JavaScript", "MySQL"],
  },
  {
    title: "Smart Waste & Route Mapping",
    description:
      "Full-stack waste management app with JWT auth, GPS tracking, and route mapping via Leaflet.js, plus REST APIs for real-time collection data.",
    tech: ["Next.js", "TypeScript", "MySQL", "Tailwind"],
  },
  {
    title: "StudyTrack",
    description:
      "AI-powered study tool generating MCQ quizzes from student notes via Groq LLaMA 3, with OCR file upload and a progress dashboard tracking quiz history.",
    tech: ["Flask", "Groq API", "SQLAlchemy", "Bootstrap"],
  },
];

export const education = [
  {
    degree: "B.Tech in Computer Science Engineering",
    school: "CET Thalassery · APJ Abdul Kalam Technological University (KTU) · CGPA 7.5/10.0",
    years: "2022 — 2026",
  },
  {
    degree: "Diploma in Computer Application",
    school: "NAM HSS Peringathur · SCOLE Kerala · Score 95%",
    years: "2021 — 2023",
  },
];

export const facts = [
  { k: "Based in", v: "Kerala, India" },
  { k: "Studying", v: "B.Tech CSE, KTU" },
  { k: "CGPA", v: "7.5 / 10.0" },
  { k: "Recently", v: "Interned @ Lenok Solution" },
  { k: "Built", v: "AeroLedger" },
  { k: "Status", v: "Open to work" },
];
