export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  period: string;
  summary: string;
  highlights: string[];
  tags: string[];
}

export type ProjectCategory = 'AI & ML' | 'Full-Stack' | 'Backend & Systems' | 'EdTech' | 'Mobile';

export interface ProjectItem {
  id: string;
  title: string;
  subtitle: string;
  categories: ProjectCategory[];
  stack: string[];
  tagline: string;
  bullets: string[];
  resumeBullet?: string;
  architectureNotes: {
    label: string;
    detail: string;
  }[];
  badge?: string;
  githubUrl: string;
  liveUrl?: string;
  featuredInResume?: boolean;
}

export interface SkillGroup {
  id: string;
  title: string;
  description: string;
  items: string[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  period: string;
}

export interface CertificationItem {
  title: string;
  provider?: string;
  domain: 'AI & ML' | 'Systems & Cloud' | 'Programming' | 'Management';
}

export const PROFILE = {
  name: 'Karthikeyan S',
  headline: 'Software & AI Engineer',
  availability: 'Seeking Software Engineering & AI-Driven Product Roles',
  email: 'skarthik1307@gmail.com',
  linkedinLabel: 'linkedin.com/in/karthikeyan-s-6b50b1327',
  linkedinUrl: 'https://www.linkedin.com/in/karthikeyan-s-6b50b1327',
  githubLabel: 'github.com/Kart-1307',
  githubUrl: 'https://github.com/Kart-1307',
  location: 'Chennai, India',
  degreeShort: 'B.E. CSE (AI & ML) · 2024–2028',
  objective:
    'Computer Science undergraduate specializing in Artificial Intelligence and Machine Learning, with hands-on experience developing full-stack applications, AI-powered platforms, AWS-deployed solutions, and machine learning workflows. Seeking opportunities in software engineering and AI-driven product development.',
};

export const EDUCATION: EducationItem[] = [
  {
    institution: 'Sri Sairam Engineering College',
    degree: 'B.E. in Computer Science and Engineering (AI & ML)',
    period: '2024 – 2028',
  },
  {
    institution: 'Srimathi Sundaravalli Memorial Educational Trust',
    degree: 'Higher Secondary Education',
    period: '2019 – 2023',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'ikomet',
    company: 'iKomet Technology Solutions Pvt. Ltd.',
    role: 'AI & Software Development Intern',
    period: 'Jun 2026 – Sep 2026',
    summary:
      'Contributed to an AI-driven SAT preparation platform with automated question generation, human-in-the-loop evaluation, and semantic quality assurance.',
    highlights: [
      'Contributed to the development of an AI-driven SAT preparation platform, building automated question generation, validation, and content improvement workflows.',
      'Developed AI-assisted educational features incorporating human-in-the-loop evaluation, semantic analysis, and quality assurance.',
      'Supported localization, Git-based collaborative development, and cross-functional product delivery.',
    ],
    tags: ['AI Workflows', 'SAT EdTech', 'Semantic Analysis', 'HITL Evaluation', 'QA', 'Git'],
  },
  {
    id: 'incubator',
    company: 'Sri Sairam Techno Incubator Foundation',
    role: 'Full-Stack Development Intern',
    period: 'Sep 17, 2026 – Oct 7, 2026',
    summary:
      'Developed the Campus Incubator Student Project & Food Token Management System automating project tracking, QR/barcode validation, thermal receipts, and catering PDFs.',
    highlights: [
      'Developed the Campus Incubator Student Project & Food Token Management System using Next.js 15, React 19, TypeScript, and Tailwind CSS v4 to streamline project tracking and automate daily meal distribution.',
      'Engineered a draft-to-finalization eligibility workflow, QR/barcode validation, and thermal receipt token generation with lifecycle tracking (Generated, Printed, Used, and Expired).',
      'Automated catering requisition PDF generation using jsPDF and developed real-time analytics dashboards for administrative monitoring.',
    ],
    tags: ['Next.js 15', 'React 19', 'TypeScript', 'Tailwind CSS v4', 'QR/Barcode', 'jsPDF'],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'stockpilot-ai',
    title: 'StockPilot AI',
    subtitle: 'Stock Market Research & ML Platform',
    categories: ['AI & ML', 'Full-Stack'],
    stack: ['React 19', 'TypeScript', 'Node.js', 'FastAPI', 'SQLite', 'Gemini API'],
    tagline:
      'Full-stack NSE/BSE research platform integrating live Upstox market feeds, Gemini-powered NLP sentiment scoring, and a zero-leakage 4-fold Walk-Forward ML ensemble.',
    bullets: [
      'Built a full-stack NSE/BSE research platform integrating live Upstox market feeds and Gemini-powered NLP sentiment scoring.',
      'Featured a zero-leakage 4-fold Walk-Forward ML ensemble, backtesting, and P25–P75 forecast cones.',
    ],
    resumeBullet:
      'Built a full-stack NSE/BSE research platform integrating live Upstox market feeds and Gemini-powered NLP sentiment scoring, featuring a zero-leakage 4-fold Walk-Forward ML ensemble, backtesting, and P25–P75 forecast cones.',
    architectureNotes: [
      {
        label: 'Market Ingestion & NLP',
        detail: 'Live Upstox V2/V3 NSE/BSE stream paired with Gemini API sentiment scoring pipeline.',
      },
      {
        label: 'Zero-Leakage Validation',
        detail: '4-fold Walk-Forward ML ensemble preventing look-ahead bias during time-series training.',
      },
      {
        label: 'Risk & Forecasting',
        detail: 'Probabilistic P25–P75 forecast cones rendered alongside strategy backtesting metrics.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/StockPilot',
    liveUrl: 'https://stockpilot-drab.vercel.app',
    featuredInResume: true,
  },
  {
    id: 'cognilearn-ai',
    title: 'CogniLearn AI',
    subtitle: 'Multimodal Learning Platform',
    categories: ['EdTech', 'AI & ML', 'Full-Stack'],
    stack: ['React', 'TypeScript', 'Express.js', 'MongoDB', 'Gemini AI'],
    tagline:
      'AI-powered personalized learning platform featuring cognitive assessments, real-time focus tracking, and dedicated student and educator management dashboards.',
    bullets: [
      'Developed an AI-powered personalized learning platform featuring cognitive assessments and real-time focus tracking.',
      'Built dedicated student and educator management dashboards backed by Express.js, MongoDB, and Gemini AI.',
    ],
    resumeBullet:
      'Developed an AI-powered personalized learning platform featuring cognitive assessments, real-time focus tracking, and dedicated student and educator management dashboards.',
    architectureNotes: [
      {
        label: 'Adaptive Assessment',
        detail: 'Gemini AI-driven cognitive profiling that tailors study pathways per learner.',
      },
      {
        label: 'Focus Telemetry',
        detail: 'Real-time attention analytics surfaced cleanly to learners and educators.',
      },
      {
        label: 'Role-Split Dashboards',
        detail: 'Distinct student learning workspace and educator classroom intelligence portal.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/CogniLearn',
    liveUrl: 'https://cogni-learn-nu.vercel.app',
    featuredInResume: true,
  },
  {
    id: 'scamguard-ai',
    title: 'ScamGuard AI',
    subtitle: 'Fraud Detection System',
    categories: ['AI & ML'],
    stack: ['Python', 'Machine Learning', 'NLP'],
    badge: 'Hackathon',
    tagline:
      'AI-based scam detection engine analyzing SMS messages, emails, URLs, and voice inputs to identify suspicious patterns and generate real-time risk scores.',
    bullets: [
      'Developed an AI-based scam detection engine that analyzes SMS messages, emails, URLs, and voice inputs.',
      'Identifies suspicious linguistic and structural patterns to generate real-time risk scores.',
    ],
    resumeBullet:
      'Developed an AI-based scam detection engine that analyzes SMS messages, emails, URLs, and voice inputs to identify suspicious patterns and generate real-time risk scores.',
    architectureNotes: [
      {
        label: '4-Channel Ingestion',
        detail: 'Unified analysis across SMS text, email bodies, URLs, and voice-derived inputs.',
      },
      {
        label: 'NLP Pattern Engine',
        detail: 'Detects urgency triggers, phishing structures, and anomalous domain indicators.',
      },
      {
        label: 'Real-Time Risk Scoring',
        detail: 'Outputs calibrated risk percentages alongside guided post-scam recovery steps.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/Scamguard-AI',
    featuredInResume: true,
  },
  {
    id: 'andaaz-se',
    title: 'Andaaz Se',
    subtitle: 'Voice-to-Cookbook AI Platform',
    categories: ['AI & ML', 'Full-Stack'],
    badge: 'Winter Hacks 2026',
    stack: ['AWS', 'React', 'TypeScript', 'Node.js', 'FastAPI', 'Gemini', 'Groq'],
    tagline:
      'Deployed multilingual (EN/TA/HI) voice-to-cookbook application on AWS (S3, DynamoDB, EventBridge, EC2, Amplify), integrating a Gemini + Groq pipeline with deterministic anti-hallucination guardrails and one-click PDF export.',
    bullets: [
      'Built and deployed a multilingual (EN/TA/HI) voice-to-cookbook application on AWS (S3, DynamoDB, EventBridge, EC2, Amplify).',
      'Integrated a Gemini + Groq pipeline with deterministic anti-hallucination guardrails and one-click PDF export.',
    ],
    resumeBullet:
      'Built and deployed a multilingual (EN/TA/HI) voice-to-cookbook application on AWS (S3, DynamoDB, EventBridge, EC2, Amplify), integrating a Gemini + Groq pipeline with deterministic anti-hallucination guardrails and one-click PDF export.',
    architectureNotes: [
      {
        label: 'Voice Capture & AWS Storage',
        detail: '60fps Web Audio capture with RMS silence pre-flight and direct presigned PUT uploads to Amazon S3, backed by DynamoDB and EventBridge.',
      },
      {
        label: 'Multilingual AI Pipeline',
        detail: 'Verbatim Gemini Audio transcription supporting en-IN, ta-IN, and hi-IN alongside Groq structured recipe extraction.',
      },
      {
        label: 'Anti-Hallucination & PDF Export',
        detail: 'Deterministic validation preserves spoken quantities faithfully and exports cookbooks in one click.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/Ande_Saaz_Amazon_McpCoders',
    liveUrl: 'https://ande-saaz-amazon-mcpcoders.amplify.app',
    featuredInResume: true,
  },
  {
    id: 'agrivest',
    title: 'AgriVest',
    subtitle: 'Precision Agronomy & Farmer Crowdfunding',
    categories: ['AI & ML', 'Full-Stack'],
    stack: ['React 19', 'TypeScript', 'Tailwind CSS v4', 'Express.js', 'Gemini Flash'],
    tagline:
      'Full-stack agricultural ecosystem combining AI plant pathology diagnostics, IoT soil telemetry visualization, mandi commodity analytics, and farmer micro-crowdfunding.',
    bullets: [
      'Developed an end-to-end agronomy client and Express.js backend supporting crop health uploads, sensor gauges, and farmer profile management.',
      'Integrated multimodal Gemini Flash diagnostics alongside market analytics to connect smallholder farmers with transparent crop-cycle funding.',
    ],
    architectureNotes: [
      {
        label: 'Crop Diagnostics',
        detail: 'Multimodal image upload workflow using Gemini Flash for rapid plant pathology assessment.',
      },
      {
        label: 'Telemetry & Market Views',
        detail: 'IoT soil probe gauges paired with APMC mandi commodity analytics dashboards.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/AgriVest',
  },
  {
    id: 'jharsafar',
    title: 'JharSafar',
    subtitle: 'AI-Assisted Regional Travel Platform',
    categories: ['Full-Stack', 'AI & ML'],
    stack: ['React 19', 'TypeScript', 'Express.js', 'PostgreSQL', 'Leaflet', 'Gemini AI'],
    tagline:
      'Full-stack Jharkhand tourism platform featuring JWT authentication, interactive Leaflet & OSRM routing with Nominatim geocoding, and a Gemini AI trip concierge.',
    bullets: [
      'Built an interactive travel explorer with Leaflet maps, OSRM routing, Nominatim geocoding, and an AI trip planning concierge powered by Google Gemini.',
      'Implemented persistent authentication with bcrypt password hashing, JWT sessions, and PGlite/PostgreSQL storage.',
    ],
    architectureNotes: [
      {
        label: 'Geospatial & Routing',
        detail: 'Leaflet map integration backed by live OSRM routing and Nominatim location lookup.',
      },
      {
        label: 'Auth & AI Concierge',
        detail: 'Express + PostgreSQL JWT auth paired with a Gemini-powered itinerary assistant.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/JharSafar-Tourism-',
  },
  {
    id: 'movie-watchlist-api',
    title: 'Movie Watchlist API',
    subtitle: 'RESTful Backend Service',
    categories: ['Backend & Systems'],
    stack: ['Node.js', 'Express', 'Prisma ORM', 'PostgreSQL', 'JWT', 'Zod'],
    tagline:
      'Production-structured REST API for managing personal movie watchlists with JWT cookie authentication, bcrypt hashing, and Zod schema validation.',
    bullets: [
      'Engineered user registration, login, and ownership-verified watchlist CRUD endpoints with Prisma ORM and PostgreSQL.',
      'Enforced strict request payload validation via Zod middleware and centralized error handling.',
    ],
    architectureNotes: [
      {
        label: 'Auth & Ownership',
        detail: 'JWT + bcrypt authentication with per-user authorization checks on watchlist mutations.',
      },
      {
        label: 'Typed Persistence',
        detail: 'Prisma ORM schema migrations over PostgreSQL paired with Zod validation.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/movie-watchlist-api',
  },
  {
    id: 'two-player-tap-game',
    title: 'Two Player Tap Game',
    subtitle: 'Mobile Game',
    categories: ['Mobile'],
    stack: ['Flutter', 'Dart'],
    tagline:
      'Responsive head-to-head two-player mobile game featuring real-time score tracking, multi-screen navigation, and adaptive UI layouts.',
    bullets: [
      'Built a responsive two-player mobile game with real-time score tracking and multi-screen navigation.',
      'Crafted adaptive UI layouts in Flutter and Dart for smooth head-to-head split-screen gameplay.',
    ],
    architectureNotes: [
      {
        label: 'Adaptive Split Layout',
        detail: 'Responsive Flutter widget tree engineered for varied mobile screen aspect ratios.',
      },
      {
        label: 'Low-Latency State',
        detail: 'Instantaneous tap capture and real-time score balance updates.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/Finger_Tap_Game',
  },
  {
    id: 'flutter-todolist-app',
    title: 'Flutter To-Do List App',
    subtitle: 'Cross-Platform Task Manager',
    categories: ['Mobile'],
    stack: ['Flutter', 'Dart'],
    tagline:
      'Clean cross-platform Flutter task management app built with modular widgets for creating, completing, and organizing daily tasks.',
    bullets: [
      'Built a cross-platform mobile task manager using Flutter and Dart with responsive list state management.',
      'Structured reusable UI components supporting Android, iOS, web, and desktop targets.',
    ],
    architectureNotes: [
      {
        label: 'Cross-Platform UI',
        detail: 'Single Dart codebase targeting mobile and desktop Flutter shells.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/flutter_todolist_app',
  },
  {
    id: 'student-management-system',
    title: 'Student Management System',
    subtitle: 'Python Data Management CLI',
    categories: ['Backend & Systems'],
    stack: ['Python', 'CSV'],
    tagline:
      'Python-based student records and academic management utility handling student profiles, marks, and staff datasets.',
    bullets: [
      'Implemented CRUD operations in Python for student profiles, subject marks, and staff directories persisted to structured CSV files.',
    ],
    architectureNotes: [
      {
        label: 'Structured Persistence',
        detail: 'Normalized CSV datasets for student profiles, marks, and staff lookup.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/Student_Managment',
  },
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    subtitle: 'Python Clinical Records CLI',
    categories: ['Backend & Systems'],
    stack: ['Python', 'CSV'],
    tagline:
      'Python management tool coordinating patient records, treatment histories, and blood bank inventory using CSV storage.',
    bullets: [
      'Built modular Python workflows to record and query patient details, treatment logs, and blood bank stock.',
    ],
    architectureNotes: [
      {
        label: 'Domain Modules',
        detail: 'Separate CSV stores for patient intake, treatments, and blood bank inventory.',
      },
    ],
    githubUrl: 'https://github.com/Kart-1307/Hospt_Managment',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming-languages',
    title: 'Programming Languages',
    description: 'Core languages for software engineering, data pipelines, and querying.',
    items: ['Java', 'Python', 'C', 'JavaScript', 'TypeScript', 'SQL'],
  },
  {
    id: 'frontend',
    title: 'Frontend',
    description: 'Component-driven web interfaces and responsive styling systems.',
    items: ['Next.js 15', 'React 19', 'Tailwind CSS'],
  },
  {
    id: 'backend',
    title: 'Backend',
    description: 'APIs, validation layers, and document generation services.',
    items: ['Node.js', 'Express.js', 'FastAPI', 'Zod', 'jsPDF'],
  },
  {
    id: 'cloud-databases',
    title: 'Cloud & Databases',
    description: 'AWS-deployed serverless/compute services and persistence engines.',
    items: ['AWS (S3, DynamoDB, EventBridge, EC2, Amplify)', 'MongoDB', 'SQLite'],
  },
  {
    id: 'ai-ml',
    title: 'AI & Machine Learning',
    description: 'Applied machine learning, NLP, and multimodal LLM integrations.',
    items: ['Machine Learning', 'NLP', 'Gemini API', 'Groq API'],
  },
  {
    id: 'core-tools',
    title: 'Core Concepts & Tools',
    description: 'Computer science fundamentals, version control, and web servers.',
    items: ['Data Structures & Algorithms', 'OOP', 'DBMS', 'Git', 'GitHub', 'Caddy'],
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    title: 'Machine Learning with Python: Build Real-World ML Models',
    provider: 'IBM – Coursera',
    domain: 'AI & ML',
  },
  {
    title: 'Introduction to Deep Learning & Neural Networks with Keras',
    provider: 'IBM – Coursera',
    domain: 'AI & ML',
  },
  {
    title: 'Introduction to Generative AI for Developers With Copilot',
    provider: 'Microsoft – Coursera',
    domain: 'AI & ML',
  },
  { title: 'Human-Centered Computing', domain: 'AI & ML' },
  { title: 'Database Management Systems (DBMS)', domain: 'Systems & Cloud' },
  { title: 'Joy of Computing Using Python', provider: 'NPTEL', domain: 'Programming' },
  { title: 'Java Certification', provider: 'Scaler Academy', domain: 'Programming' },
  { title: 'Introduction to Cloud Computing', provider: 'Simplilearn', domain: 'Systems & Cloud' },
  { title: 'Project Management', provider: 'LinkedIn Learning', domain: 'Management' },
  { title: 'Cisco Networking Basics', provider: 'Cisco Academy', domain: 'Systems & Cloud' },
];
