
export type ProjectStatus =
  | "Live"
  | "In Progress"
  | "Under Review & Analysis"
  | "Pre-Launch Review";

export interface Project {
  id: string;
  name: string;
  category: string;
  status: ProjectStatus;
  description: string;
  technologies: string[];
  highlights: string[];
  githubUrl?: string;
  liveUrl?: string;
}

export const projects: Project[] = [
  {
    id: "sterling-trade-bot",
    name: "Sterling Trade Bot",
    category: "Financial Data Intelligence",
    status: "Live",
    description:
      "An SEC insider-trading intelligence platform that ingests Forms 3, 4 and 5 filings and turns them into structured, explorable intelligence. It observes and analyses filings only — it never places trades.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "Neon",
      "Render",
      "Gemini API",
    ],
    highlights: [
      "SEC Forms 3/4/5 filing ingestion pipelines",
      "Amendment supersession so corrected filings never double-count",
      "Insider ownership tracking across statements",
      "Cluster and pattern detection with supporting evidence",
      "Animated spider-web relationship graphs linking insiders and companies",
      "AI filing Q&A grounded in the filing text (Gemini)",
    ],
    liveUrl: "https://insider-trades-crawler.onrender.com",
  },
  {
    id: "multi-market-trading-platform",
    name: "Multi-Market Trading Platform",
    category: "Algorithmic Trading Systems",
    status: "Live",
    description:
      "A multi-market (crypto, stocks, forex) trading-intelligence platform with an automatic trading agent: market-data crawlers feed a deterministic technical-analysis engine, a Gemini AI advisory layer offers analysis, and an independent risk engine approves or rejects every order. Demo and paper trading only — live trading is locked.",
    technologies: [
      "Python",
      "FastAPI",
      "PostgreSQL",
      "TimescaleDB",
      "Redis Streams",
      "Next.js",
      "TypeScript",
      "MQL5",
      "Gemini API",
    ],
    highlights: [
      "Market-data crawlers across crypto, stocks and forex venues",
      "Deterministic technical-analysis and market-regime engine",
      "AI advisory layer (Gemini) that never holds broker credentials",
      "Independent risk engine with kill switch and position limits",
      "Backtesting and paper-trading engine",
      "Broker-neutral execution adapters (Alpaca, OANDA, Coinbase paper)",
      "MT5 bridge expert advisor executing HMAC-signed orders only",
      "314 automated tests",
    ],
    liveUrl: "https://sterling-trading-web.onrender.com",
  },
  {
    id: "sentineldesk",
    name: "SentinelDesk",
    category: "Cybersecurity Engineering",
    status: "In Progress",
    description:
      "A defensive cybersecurity platform in development, designed to give security teams a central place to monitor authorised assets, assess vulnerabilities, track potential threats, manage incidents, and review security activity.",
    technologies: [
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
    ],
    highlights: [
      "Authorised asset discovery and monitoring",
      "Vulnerability assessment and security analysis",
      "Threat monitoring and detection workflows",
      "Security incident tracking and management",
      "Centralised security analytics",
    ],
    githubUrl:
      "https://github.com/SamuelEkpo/sentineldesk-security-monitor",
  },
  {
    id: "fios-grid",
    name: "FIOS Grid Digital Ecosystem",
    category: "Full-Stack Software Engineering",
    status: "In Progress",
    description:
      "A full-stack digital services ecosystem being developed to connect clients with digital professionals. The platform brings together service requests, quotation workflows, project coordination, online payments, and technology education.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
      "Paystack",
    ],
    highlights: [
      "Client registration and service request workflows",
      "Automated request assessment and quotation generation",
      "Administrative management dashboards",
      "Client project tracking and progress updates",
      "FIOS Grid Tech Academy",
      "Online payment integration",
    ],
  },
  {
    id: "skyline-air",
    name: "Skyline Air",
    category: "Airline Booking & Management",
    status: "Under Review & Analysis",
    description:
      "An airline booking and management platform currently undergoing review and technical analysis. Its proposed scope covers passenger reservations, flight administration, booking workflows, and operational management.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "Express.js",
      "PostgreSQL",
      "Prisma",
    ],
    highlights: [
      "Flight search and fare comparison",
      "Passenger seat selection and reservations",
      "Booking lifecycle and transaction management",
      "Payment verification workflows",
      "Flight and aircraft administration",
      "Passenger and crew management",
    ],
  },
  {
    id: "booksmart",
    name: "BookSmart",
    category: "SaaS Product Engineering",
    status: "In Progress",
    description:
      "A business appointment and scheduling platform for service-based businesses. It covers calendar management, customer records, staff assignment, service catalogs, and booking workflows with a modern workspace UI.",
    technologies: [
      "Next.js",
      "React",
      "TypeScript",
      "CSS Modules",
    ],
    highlights: [
      "Appointment calendar with month, week, and day views",
      "Customer, staff, and service management",
      "Reusable UI system for tables, modals, and status badges",
      "New appointment flow with validation and scheduling rules",
      "Workspace navigation designed for business operators",
    ],
  },
  {
    id: "aethermind",
    name: "AetherMind",
    category: "AI Engineering",
    status: "Live",
    description:
      "An AI software-engineering platform with controlled autonomy: it plans, asks for approval, executes and verifies. Specialist Agents, the Engineering Lab, the SDK & Plugin Ecosystem and Voice Engineering are all live.",
    technologies: [
      "Artificial Intelligence",
      "Python",
      "FastAPI",
      "Next.js",
      "TypeScript",
      "PostgreSQL",
      "Gemini API",
    ],
    highlights: [
      "Specialist Agents with plan → approve → execute → verify workflow",
      "Engineering Lab for testing, debugging and API work",
      "SDK & Plugin Ecosystem with permission-gated tools",
      "Voice Engineering with Gemini transcription",
      "Codebase understanding and architecture analysis",
      "Hybrid local and cloud AI architecture",
    ],
    liveUrl: "https://aethermind-site.onrender.com",
  },
];
