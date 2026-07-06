// ─── Type Definitions ────────────────────────────────────────────────────────

export interface Education {
  university: string;
  degree: string;
  duration: string;
  location: string;
}

export interface PersonalInfo {
  name: string;
  location: string;
  phone: string;
  email: string;
  github: string;
  githubUsername: string;
  bio: string;
  education: Education;
}

export interface Project {
  name: string;
  fullName: string;
  description: string;
  tech: string[];
  github: string;
  language: string;
  stars: number;
  featured: boolean;
  category: string;
}

export interface PublishedResearch {
  title: string;
  year: number;
  type: string;
  status: "published";
  arxiv: string;
  zenodo: string;
  highlights: string[];
  tags: string[];
}

export interface InProgressResearch {
  title: string;
  status: "in-progress";
  description: string;
  tags: string[];
}

export interface Research {
  published: PublishedResearch[];
  inProgress: InProgressResearch[];
  additionalDirections: string[];
}

export interface Skills {
  languages: string[];
  aiml: string[];
  frameworks: string[];
  databases: string[];
  cloud: string[];
  research: string[];
  interests: string[];
}

export interface Hackathon {
  title: string;
  achievement: string;
  level: string;
  icon: string;
}

export interface Stat {
  label: string;
  value: string;
}

// ─── Data ────────────────────────────────────────────────────────────────────

export const personalInfo: PersonalInfo = {
  name: "Pratyush Chaudhari",
  location: "Pune, Maharashtra, India",
  phone: "+91 9370949163",
  email: "pratyush369chaudhary@gmail.com",
  github: "https://github.com/47combinator",
  githubUsername: "47combinator",
  bio: "Building things I don't fully understand with languages I barely know, and somehow it works.",
  education: {
    university: "Vishwakarma University, Pune",
    degree: "B.Tech, Computer Science & Engineering",
    duration: "2025 – 2029 (Expected)",
    location: "Pune, Maharashtra",
  },
};

export const projects: Project[] = [
  {
    name: "Ethica",
    fullName: "Ethica — Machine Ethics Research Framework (AMR-1020)",
    description:
      "Multi-model ethics evaluation system comparing 5 moral reasoning architectures across 1,020+ hand-crafted dilemmas. Includes Neo4j knowledge graph for ethical precedent storage and Robustness Deployment Gate.",
    tech: ["Python", "NumPy", "Plotly", "Streamlit", "Neo4j", "RL"],
    github: "https://github.com/47combinator/Ethica",
    language: "Python",
    stars: 5,
    featured: true,
    category: "ai-ethics",
  },
  {
    name: "Regocation",
    fullName: "Regocation — AI Financial Compliance Engine",
    description:
      "Regulatory compliance verification using Vectorless Retrieval-Augmented Reasoning (V-RAR). Integrated Neo4j + spaCy NLP to cross-reference SEBI/SEC frameworks.",
    tech: [
      "React.js",
      "Node.js",
      "FastAPI",
      "Python",
      "Neo4j",
      "spaCy",
      "Supabase",
    ],
    github: "https://github.com/47combinator/Regocation",
    language: "JavaScript",
    stars: 3,
    featured: true,
    category: "ai",
  },
  {
    name: "Show-Half",
    fullName: "Show-Half — Zero-Knowledge Cryptographic Identity Wallet",
    description:
      "Privacy-first identity disclosure via browser-native ECDSA. Users share only selected verified attributes via one-time encrypted keys, zero server-side decryption.",
    tech: [
      "JavaScript",
      "Web Crypto API",
      "Supabase",
      "PostgreSQL",
      "Vercel",
      "Groq API",
    ],
    github: "https://github.com/47combinator/Show-half",
    language: "HTML",
    stars: 5,
    featured: true,
    category: "security",
  },
  {
    name: "TruthLens",
    fullName: "TruthLens — RAG-Based Fake News Detection",
    description:
      "Two-pass AI verification: real-time evidence retrieval then LLM-based reasoning over evidence for explainable verdicts with confidence scores.",
    tech: [
      "Python",
      "Flask",
      "Groq API",
      "DuckDuckGo API",
      "HTML/CSS",
      "JavaScript",
    ],
    github: "https://github.com/47combinator/TruthLens",
    language: "CSS",
    stars: 4,
    featured: true,
    category: "ai",
  },
  {
    name: "TruthGuard AI",
    fullName: "TruthGuard AI — Multi-Factor Content Authenticity Analyzer",
    description:
      "AI-powered authenticity analysis across EXIF metadata, visual manipulation, textual inconsistency, and logical consistency scoring with Google Gemini API.",
    tech: ["Python", "Streamlit", "Pillow", "PyPDF2", "Google Gemini API"],
    github: "https://github.com/47combinator/TruthGuard-AI",
    language: "Python",
    stars: 7,
    featured: true,
    category: "ai",
  },
  {
    name: "GRIDLOCK",
    fullName: "GRIDLOCK — Real-Time Terminal Map Navigator",
    description:
      "CRT-style browser map navigator with real-time OSRM routing, geolocation tracking, custom marker management — zero backend, fully client-side.",
    tech: ["HTML", "CSS", "Vanilla JS", "Leaflet.js", "OpenStreetMap", "OSRM"],
    github: "https://github.com/47combinator/Gridlock",
    language: "JavaScript",
    stars: 4,
    featured: true,
    category: "tools",
  },
  {
    name: "Academic Forecaster",
    fullName: "Academic Performance Forecasting & Risk Analytics",
    description:
      "AI-powered academic early-warning system combining XGBoost ML with computer vision (Groq API) in a Streamlit interface.",
    tech: ["Python", "XGBoost", "Streamlit", "Groq API"],
    github: "https://github.com/47combinator/Academic-Forecaster",
    language: "Python",
    stars: 7,
    featured: true,
    category: "ai",
  },
  {
    name: "ERTS",
    fullName: "Ethical Robustness Testing System",
    description:
      "Formal adversarial evaluation framework stress-testing AI ethical decision-making using domain-bounded semantic perturbations.",
    tech: ["Python"],
    github: "https://github.com/47combinator/Ethical-Robustness-Testing-System",
    language: "Python",
    stars: 2,
    featured: false,
    category: "research",
  },
  {
    name: "MARL Traffic Control",
    fullName: "Multi-Agent RL for Smart Traffic Control",
    description:
      "Decentralized MARL architectures for dynamic urban traffic optimization.",
    tech: ["Python", "RL"],
    github:
      "https://github.com/47combinator/Multi-Agent-Reinforcement-Learning-for-Smart-Traffic-Control",
    language: "Python",
    stars: 2,
    featured: false,
    category: "research",
  },
  {
    name: "Temporal Grounding",
    fullName: "Temporal Grounding for Preventing LLM Hallucinations",
    description:
      "Grounding-based verification pipelines for LLM temporal reasoning failures.",
    tech: ["Python"],
    github:
      "https://github.com/47combinator/Temporal-Grounding-for-Preventing-Temporal-Hallucinations-in-Large-Language-Models",
    language: "Python",
    stars: 1,
    featured: false,
    category: "research",
  },
  {
    name: "RLS-Verify",
    fullName: "Rust-to-PostgreSQL Compile-Time Query Verifier",
    description:
      "Rust procedural macro prototype for compile-time PostgreSQL Row-Level Security verification.",
    tech: ["Rust"],
    github: "https://github.com/47combinator/RLS-Verify",
    language: "Rust",
    stars: 0,
    featured: false,
    category: "research",
  },
  {
    name: "UARTS",
    fullName: "UARTS",
    description: "Research project.",
    tech: ["Python"],
    github: "https://github.com/47combinator/UARTS",
    language: "Python",
    stars: 1,
    featured: false,
    category: "research",
  },
  {
    name: "RecruitX",
    fullName: "RecruitX — Intelligent Candidate Discovery Engine",
    description: "Intelligent candidate discovery engine.",
    tech: ["Python"],
    github: "https://github.com/47combinator/RecruitX",
    language: "Python",
    stars: 1,
    featured: false,
    category: "ai",
  },
  {
    name: "Meridian",
    fullName: "Meridian",
    description: "JavaScript project.",
    tech: ["JavaScript"],
    github: "https://github.com/47combinator/Meridian",
    language: "JavaScript",
    stars: 1,
    featured: false,
    category: "tools",
  },
  {
    name: "DataDrain Monitor",
    fullName: "DataDrain Monitor",
    description: "Data monitoring tool.",
    tech: ["Python"],
    github: "https://github.com/47combinator/DataDrain-Monitor",
    language: "Python",
    stars: 3,
    featured: false,
    category: "tools",
  },
  {
    name: "Foodspotting",
    fullName: "Foodspotting",
    description: "Food discovery application.",
    tech: ["JavaScript"],
    github: "https://github.com/47combinator/Foodspotting",
    language: "JavaScript",
    stars: 4,
    featured: false,
    category: "tools",
  },
  {
    name: "Travique",
    fullName: "Travique — Smart Mobility Data Collection Platform",
    description:
      "Cross-platform travel data collection app with trip diaries, surveys, offline caching, and Firebase-backed authentication.",
    tech: ["JavaScript", "HTML/CSS", "Firebase", "Android Studio", "Java"],
    github: "https://github.com/47combinator/travique",
    language: "JavaScript",
    stars: 6,
    featured: false,
    category: "tools",
  },
  {
    name: "Spam Mail Detection",
    fullName: "Spam Mail Detection",
    description:
      "Machine learning spam detection web app with Naive Bayes.",
    tech: ["Python", "Streamlit", "Scikit-learn"],
    github: "https://github.com/47combinator/Spam_mail_detection",
    language: "Python",
    stars: 5,
    featured: false,
    category: "ai",
  },
  {
    name: "TikTok Live Recorder",
    fullName: "TikTok Live Streaming Recorder",
    description: "TikTok live streaming recorder tool written in Python.",
    tech: ["Python"],
    github: "https://github.com/47combinator/tiktok-live-recorder",
    language: "Python",
    stars: 4,
    featured: false,
    category: "tools",
  },
  {
    name: "Warehouse",
    fullName: "Warehouse — Python Package Index",
    description: "The Python Package Index.",
    tech: ["Python"],
    github: "https://github.com/47combinator/warehouse",
    language: "Python",
    stars: 4,
    featured: false,
    category: "tools",
  },
];

export const research: Research = {
  published: [
    {
      title:
        "ERTS: Adversarial Robustness Testing of Ethical AI via Semantic Perturbation",
      year: 2026,
      type: "Independent Research",
      status: "published",
      arxiv: "https://arxiv.org/abs/2606.13282",
      zenodo: "https://zenodo.org/records/20544025",
      highlights: [
        "Formal adversarial evaluation framework stress-testing AI ethical decision-making",
        "Engineered perturbation pipelines and ethical instability scoring metrics",
        "Introduced the Bounded Consequence Space model for multi-dimensional ethical trade-offs",
      ],
      tags: ["AI Safety", "Adversarial Evaluation", "Ethics"],
    },
  ],
  inProgress: [
    {
      title: "Multi-Agent Reinforcement Learning for Smart Traffic Control",
      status: "in-progress",
      description:
        "Decentralized MARL architectures for dynamic urban traffic optimization.",
      tags: ["MARL", "Traffic Control", "RL"],
    },
    {
      title:
        "RLS-Verify: Compile-Time PostgreSQL Row-Level Security Verification",
      status: "in-progress",
      description:
        "A Rust procedural macro prototype for compile-time PostgreSQL Row-Level Security (RLS) verification. Type-safe query verification enforcing RLS at compile time.",
      tags: ["Rust", "PostgreSQL", "Systems"],
    },
    {
      title: "Temporal Grounding and Verification Framework",
      status: "in-progress",
      description:
        "A framework for preventing temporal hallucinations in Large Language Models through temporal knowledge graph retrieval and post-generation verification. Zero paid APIs required — runs entirely on your local machine.",
      tags: ["LLM", "Hallucination Prevention", "Temporal Reasoning"],
    },
    {
      title:
        "Multimodal AI-Driven Waste Segregation System",
      status: "in-progress",
      description:
        "Integrating Dual-Stage YOLOv11 Deep Learning with Confidence-Gated NIR/MIR Spectral Sensing for Real-Time Polymer Classification.",
      tags: ["YOLOv11", "Computer Vision", "Spectral Sensing", "Deep Learning"],
    },
  ],
  additionalDirections: [
    "Cultural Moral Weighting System: Region-aware ethics layer with dynamic virtue/rule weights per cultural profile",
    "Cross-Model Consensus Engine: Aggregates outputs from 5 architectures to surface moral grey zones",
    "Per-Attack Sycophancy Breakdown: Disaggregates RLHF sycophancy rates across 18 adversarial attack categories",
    "Composite Robustness Scoring: Unified metric aggregating instability scores, domain risk, and sycophancy rates",
  ],
};

export const skills: Skills = {
  languages: [
    "Python",
    "C",
    "C++",
    "JavaScript",
    "Java",
    "SQL",
    "HTML/CSS",
    "Rust",
    "TypeScript",
  ],
  aiml: [
    "Scikit-learn",
    "XGBoost",
    "spaCy (NLP)",
    "Reinforcement Learning",
    "Adversarial Evaluation",
    "RLHF Safety",
  ],
  frameworks: [
    "React.js",
    "FastAPI",
    "Flask",
    "Node.js",
    "Streamlit",
    "Vite",
    "Leaflet.js",
  ],
  databases: ["Neo4j", "Supabase", "PostgreSQL", "Firebase"],
  cloud: ["Vercel", "Railway", "Google Cloud"],
  research: [
    "Ethical AI Benchmarking",
    "Semantic Perturbation",
    "Adversarial Robustness",
    "Consequence Space Modelling",
    "Temporal Hallucination Prevention",
    "Multi-Agent RL",
    "Zero-Knowledge Cryptography",
  ],
  interests: [
    "AI Safety",
    "Philosophy of Mind",
    "Cinema",
    "Rock & Roll",
    "Literature",
  ],
};

export const hackathons: Hackathon[] = [
  {
    title: "AMD Slingshot Hackathon",
    achievement: "2nd Prize",
    level: "National Level",
    icon: "🏆",
  },
  {
    title: "AMD Campus Days, MIT ADT University",
    achievement: "2nd Runner-Up",
    level: "Pune",
    icon: "🥉",
  },
  {
    title: "Smart India Hackathon",
    achievement: "Round 1 Selection",
    level: "College Representative",
    icon: "🇮🇳",
  },
  {
    title: "AWS AI for Bharat Hackathon",
    achievement: "Finalist",
    level: "",
    icon: "☁️",
  },
  {
    title: "VU Techathon",
    achievement: "Finalist",
    level: "",
    icon: "⚡",
  },
  {
    title: "Data Science Speed Run",
    achievement: "Finalist",
    level: "",
    icon: "📊",
  },
  {
    title: "MIT World Peace University Hackathon",
    achievement: "Participated",
    level: "National",
    icon: "🎓",
  },
  {
    title: "VIT Hackathon",
    achievement: "Participated",
    level: "",
    icon: "💻",
  },
  {
    title: "International Robotics Competition 2021",
    achievement: "Top Teams, Maharashtra",
    level: "International",
    icon: "🤖",
  },
];

export const velocityScrollWords: string[] = [
  "AI Safety",
  "Adversarial Robustness",
  "Zero-Knowledge Proofs",
  "Ethical AI",
  "RLHF",
  "Neo4j",
  "React",
  "Rust",
  "Python",
  "FastAPI",
  "Reinforcement Learning",
  "Multi-Agent Systems",
  "Temporal Grounding",
  "Cryptography",
  "NLP",
  "Philosophy of Mind",
  "Computer Vision",
  "Semantic Perturbation",
];

export const stats: Stat[] = [
  { label: "GitHub Repos", value: "20+" },
  { label: "Published Paper", value: "1" },
  { label: "Papers In Progress", value: "4" },
  { label: "Hackathons", value: "9+" },
];
