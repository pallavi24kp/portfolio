import {
  Project,
  ExperienceItem,
  SkillGroup,
  AchievementItem,
  SocialLink,
} from "@/types";

export const PERSONAL_INFO = {
  name: "Pallavi K P",
  title: "GenAI Engineer & Full-Stack Systems Builder",
  shortBio:
    "Building full-stack AI systems, agentic architectures, and multimodal ML pipelines. Focused on production-grade AI: RAG, multi-agent orchestration, and applied ML across complex domains.",
  fullAbout:
    "Final-year B.E. student in Artificial Intelligence & Machine Learning at Bangalore Institute of Technology (VTU), graduating 2027, CGPA 8.06. Former GenAI Engineer Intern at OxiqAI (remote), where I built full-stack AI systems, agentic architectures, and multimodal ML pipelines. Focused on production-grade AI: RAG, multi-agent orchestration, and applied ML across domains like geopolitical risk, medical diagnostics, food safety compliance, and blockchain-integrated data systems.",
  location: "Bangalore, India",
  email: "kppallavi712@gmail.com",
  phone: "+91-9019117377",
  education: {
    degree: "B.E. in Artificial Intelligence & Machine Learning",
    institution: "Bangalore Institute of Technology (VTU)",
    gradYear: "2027",
    cgpa: "8.06",
  },
  status: "Available for High-Impact GenAI & AI/ML Engineering Roles",
};

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: "GitHub",
    url: "https://github.com/pallavi24kp",
    display: "github.com/pallavi24kp",
    icon: "github",
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/pallavi-k-p-9719ab2a0/",
    display: "linkedin.com/in/pallavi-k-p",
    icon: "linkedin",
  },
  {
    name: "Email",
    url: "mailto:kppallavi712@gmail.com",
    display: "kppallavi712@gmail.com",
    icon: "mail",
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: "GenAI Engineer Intern",
    company: "OxiqAI",
    type: "Remote",
    period: "June 2026 – September 2026",
    bullets: [
      "Engineered and debugged a multi-agent orchestration pipeline (7+ sequential sub-agents with human-in-the-loop checkpoints) using FastAPI, PostgreSQL, Supabase",
      "Built a read-only monitoring sub-agent and frontend-backend integration layer for real-time pipeline state tracking",
      "Conducted full-codebase audits, identified defects across severity tiers, authored fix specs adopted by the dev team",
      "Implemented RBAC and led a UI redesign across 20+ pages",
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "aetherguard",
    title: "War Risk Prediction System",
    codename: "AetherGuard",
    hook: "Real-time 3D geospatial intelligence platform predicting country instability and conflict escalation.",
    categories: ["GenAI", "ML", "Full-Stack"],
    metrics: [
      { label: "GDELT Events", value: "38.2M+" },
      { label: "Country Pairs", value: "703" },
      { label: "Model R²", value: "0.86" },
      { label: "API Latency", value: "<100ms" },
    ],
    bullets: [
      "Real-time 3D geospatial intelligence dashboard: Next.js, TypeScript, React Globe GL, Deck.gl, MapLibre, Zustand, React Query",
      "Processes 38.2M+ GDELT events across 703 country pairs",
      "FastAPI REST APIs with sub-100ms latency",
      "Versioned Country Instability Index (LightGBM/XGBoost) with a guardrail model-promotion gate, R²=0.86, RMSE=9.41",
      "Celery + PostgreSQL + Redis pipeline for 15-min live ingestion and monthly retraining",
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "React Globe GL",
      "Deck.gl",
      "MapLibre",
      "Zustand",
      "FastAPI",
      "LightGBM",
      "XGBoost",
      "Celery",
      "PostgreSQL",
      "Redis",
    ],
    githubUrl: "https://github.com/pallavi24kp",
  },
  {
    id: "behavioral-observability",
    title: "Multimodal Behavioral Observability Engine",
    hook: "Real-time triage combining sentiment analysis, keystroke telemetry, and acoustic voice signals.",
    categories: ["GenAI", "ML"],
    metrics: [
      { label: "Inference Latency", value: "0.1ms" },
      { label: "Latency Speedup", value: "~80ms → 0.1ms" },
      { label: "Signal Fusion", value: "Tri-Modal" },
    ],
    bullets: [
      "Real-time triage combining DistilRoBERTa sentiment analysis, keystroke telemetry, acoustic voice signals",
      "Personalized Cognitive Strain Index: rolling baselines, Z-score normalization, EMA smoothing",
      "Optimized inference (singleton model loading + LRU caching): ~80ms → 0.1ms per request",
    ],
    techStack: [
      "PyTorch",
      "DistilRoBERTa",
      "FastAPI",
      "Python",
      "Acoustic Telemetry",
      "LRU Cache",
      "Z-score Analytics",
    ],
    githubUrl: "https://github.com/pallavi24kp",
  },
  {
    id: "pathogen-detection",
    title: "Multimodal AI-Based Pathogen Detection System",
    hook: "Tri-modal diagnostic pipeline analyzing biological imagery, genomic k-mers, and medical records.",
    categories: ["GenAI", "ML"],
    metrics: [
      { label: "Malaria Accuracy", value: "96.7%" },
      { label: "DNA Pathogens", value: "94.2%" },
      { label: "Publication", value: "IEEE Format" },
    ],
    bullets: [
      "Tri-modal diagnostic pipeline: ResNet50/VGG19, k-mer DNA analysis, LightGBM, FastAPI",
      "96.7% accuracy (malaria), 94.2% accuracy across 5 DNA pathogen classes",
      "RAG-based medical assistant (Gemini + local knowledge base + live web search) for clinician-readable explanations",
      "Streaming chat API endpoint; co-authored an IEEE-format research paper on the system",
    ],
    techStack: [
      "ResNet50",
      "VGG19",
      "LightGBM",
      "FastAPI",
      "Google Gemini",
      "RAG",
      "k-mer DNA Analysis",
      "Python",
    ],
    githubUrl: "https://github.com/pallavi24kp",
  },
  {
    id: "food-safety",
    title: "FoodSafe Intelligence Platform",
    hook: "Enterprise-grade GraphRAG platform for food safety compliance, recalls, and research literature.",
    categories: ["GenAI", "Full-Stack"],
    metrics: [
      { label: "Embedding Dim", value: "384-dim" },
      { label: "Agent Suite", value: "5 Agents" },
      { label: "Deployment", value: "Vercel Live" },
    ],
    bullets: [
      "Enterprise-grade GraphRAG platform for food safety compliance, recalls, and research literature",
      "Hybrid Neo4j knowledge graph + Qdrant vector DB (384-dim embeddings, BAAI/bge-small-en-v1.5)",
      "Multi-agent suite powered by Google Gemini: Expert Copilot, Compliance Inspector, Risk Assessment Agent, Literature Research Agent, Fact-Check/Verification Engine",
      "Multimodal ingestion pipeline: PDF/CSV/XLSX/DOCX/JSON/image (PaddleOCR), GLiNER zero-shot entity extraction",
      "React 19 + Vite frontend with live graph visualization; deployed on Vercel serverless (FastAPI backend)",
    ],
    techStack: [
      "React 19",
      "Vite",
      "Neo4j",
      "Qdrant",
      "Google Gemini",
      "FastAPI",
      "GLiNER",
      "PaddleOCR",
      "GraphRAG",
      "Vercel",
    ],
    githubUrl: "https://github.com/pallavi24kp",
    liveUrl: "https://food-safety-intelligence.vercel.app",
  },
  {
    id: "blockchain-ml-sharing",
    title: "Blockchain-Based Data Sharing System for ML",
    hook: "Decentralized data-sharing layer for ML training data with incentive-aligned model validation.",
    categories: ["Blockchain", "ML"],
    metrics: [
      { label: "Protocol", value: "Ethereum/Solidity" },
      { label: "Storage", value: "IPFS / Pinata" },
      { label: "Pattern", value: "0xDeCA10B" },
    ],
    bullets: [
      "Decentralized data-sharing layer for ML training data: Ethereum, Solidity smart contracts, Hardhat",
      "IPFS/Pinata for decentralized storage, MetaMask + Viem for wallet integration",
      "Explored incentive-aligned model validation patterns from Microsoft's 0xDeCA10B research",
    ],
    techStack: [
      "Solidity",
      "Ethereum",
      "Hardhat",
      "IPFS",
      "Pinata",
      "MetaMask",
      "Viem",
      "Python",
    ],
    githubUrl: "https://github.com/pallavi24kp",
  },
  {
    id: "automated-video-dubbing",
    title: "Automated Video Dubbing System",
    hook: "End-to-end pipeline turning any YouTube video into natural-sounding English-dubbed output.",
    categories: ["GenAI", "ML", "Full-Stack"],
    metrics: [
      { label: "Video Transcoding", value: "Zero Re-encode" },
      { label: "ASR & Synthesis", value: "Whisper + XTTS" },
      { label: "Translation", value: "IndicTrans2" },
    ],
    bullets: [
      "End-to-end pipeline turning any YouTube video into a natural-sounding English-dubbed output",
      "yt-dlp + Whisper for fetch & transcription, IndicTrans2 for translation from Indian languages, edge-tts for speech synthesis",
      "ffmpeg remixing that swaps audio into the original video without re-encoding visuals",
      "Multi-speaker diarization and per-speaker voice cloning (pyannote.audio, Coqui XTTS) as a stretch feature",
      "FastAPI + React frontend wrapper around the core dubbing pipeline",
    ],
    techStack: [
      "yt-dlp",
      "Whisper",
      "IndicTrans2",
      "edge-tts",
      "ffmpeg",
      "pyannote.audio",
      "Coqui XTTS",
      "FastAPI",
      "React",
    ],
    githubUrl: "https://github.com/pallavi24kp",
  },
  {
    id: "transitops",
    title: "TransitOps — Smart Transport Operations Platform",
    hook: "Full-stack fleet operations platform with strict service-layer business rules and an AI Dispatch Copilot.",
    categories: ["Full-Stack", "GenAI", "Team Project"],
    metrics: [
      { label: "E2E Tests Passing", value: "73 Tests" },
      { label: "RBAC Roles", value: "4 Roles" },
      { label: "Award / Event", value: "Odoo Hackathon '26" },
      { label: "Deployment", value: "Vercel Live" },
    ],
    bullets: [
      "Full-stack fleet operations platform: React/TypeScript frontend, FastAPI backend, Node.js AI microservice",
      "Enforces business rules at the service layer — a trip can't dispatch with an unavailable vehicle, suspended driver, expired license, or overloaded cargo",
      "AI Dispatch Copilot: natural-language trip planning (\"send the nearest van to Surat with 500kg cargo\")",
      "AI-powered fuel anomaly detection and maintenance risk scoring",
      "RBAC across 4 roles (Dispatcher, Fleet Manager, Safety Officer, Financial Analyst); 73 E2E tests passing",
    ],
    techStack: [
      "React",
      "TypeScript",
      "FastAPI",
      "Node.js",
      "AI Copilot",
      "RBAC",
      "E2E Testing",
      "Vercel",
    ],
    githubUrl: "https://github.com/pallavi24kp",
    liveUrl: "https://transitops-woad.vercel.app",
    isTeamProject: true,
    teamMembers: "Anushka, Divyashree, Likitha Shree",
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    category: "Languages",
    skills: ["Python", "C", "SQL", "Java"],
  },
  {
    category: "AI / Machine Learning",
    skills: [
      "PyTorch",
      "TensorFlow",
      "LangChain",
      "LangGraph",
      "RAG",
      "Hugging Face Transformers",
      "LightGBM",
      "XGBoost",
      "GraphRAG",
      "GLiNER",
    ],
  },
  {
    category: "Backend & Frontend",
    skills: ["FastAPI", "Flask", "Celery", "Redis", "Next.js", "React"],
  },
  {
    category: "Data & Infrastructure",
    skills: [
      "PostgreSQL",
      "Supabase",
      "Neo4j",
      "Qdrant",
      "Docker",
      "Git",
      "Vercel",
    ],
  },
  {
    category: "Blockchain",
    skills: ["Solidity", "Ethereum", "Hardhat", "IPFS"],
  },
];

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    title:
      "Co-Author, IEEE-Format Research Paper",
    description:
      'Paper: "Pathogen Detection from Human Biological Data Using Machine Learning: A Multimodal AI-Powered Diagnostic System". Features a tri-modal diagnostic pipeline achieving 96.7% accuracy (malaria) & 94.2% accuracy (DNA pathogens) with Gemini-powered clinician-readable explanations.',
    category: "Publication",
    badge: "IEEE Publication",
  },
  {
    title: "2nd Place – Code Busters (Java)",
    description:
      "Secured 2nd place in the Code Busters Java programming and algorithmic problem-solving competition held at VTU Muddenahalli.",
    category: "Competition",
    badge: "2nd Place / Silver",
  },
  {
    title: "Event Lead – NodedotAI Techno-Cultural Club",
    description:
      "Organized and spearheaded technical AI workshops, hackathons, and community-driven machine learning learning tracks for student engineers.",
    category: "Leadership",
    badge: "Executive Leadership",
  },
];

export const STATS_HIGHLIGHTS = [
  { label: "Sub-Agents Orchestrated", value: "7+" },
  { label: "GDELT Events Processed", value: "38.2M+" },
  { label: "Pathogen Detection Acc.", value: "96.7%" },
  { label: "Passing E2E Test Suite", value: "73" },
];
