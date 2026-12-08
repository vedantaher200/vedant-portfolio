import type { ProjectItem } from '../types/portfolio';

export const PROJECTS: ProjectItem[] = [
  {
    id: 'hiremind-ai',
    title: 'HireMind AI',
    tagline: 'Autonomous Multi-Modal Recruitment Intelligence Platform',
    shortDescription:
      'AI-powered recruitment platform for candidate assessment, resume screening, AI interviews, smart ranking, and structured recruitment pipeline workflows.',
    category: 'AI & Machine Learning',
    status: 'In Development',
    projectContext: 'Full-Stack AI Recruitment Platform',
    problemStatement:
      'Recruiters spend disproportionate time manually screening unstructured resumes across multiple hiring stages, while applicants lack transparent stage-by-stage visibility.',
    objective:
      'Build an end-to-end recruitment platform uniting candidate applications, AI-assisted resume screening, behavioral assessment, and recruiter analytics.',
    contribution:
      'Built React/TypeScript candidate and recruiter workflows integrated with Supabase authentication/tables and Vercel serverless AI endpoints.',
    solution:
      'React + TypeScript application backed by Supabase Auth/PostgreSQL tables and a Vercel Express serverless handler (/api/ai) integrating Gemini with rule-based fallback.',
    features: [
      'Separate candidate and recruiter workflows',
      'Resume upload and AI-assisted screening & scoring',
      'Job and internship posting with application persistence',
      'Assessment, interview, and recruitment analytics views',
    ],
    featureBreakdown: {
      implemented: [
        'Candidate and recruiter workflow interfaces',
        'Job posting and application tracking flows',
        'Supabase schema & migration setup for applications and interviews',
      ],
      inDevelopment: [
        'Vercel serverless Gemini analysis & ranking refinement',
        'Multi-user authentication & storage deployment hardening',
      ],
      planned: [
        'Advanced recruiter cohort analytics exports',
      ],
    },
    techStack: ['React', 'TypeScript', 'Supabase', 'Express.js', 'Generative AI'],
    groupedTechStack: {
      frontend: ['React', 'TypeScript'],
      backend: ['Express.js', 'Supabase'],
      database: ['PostgreSQL'],
      aiMl: ['Generative AI'],
    },
    githubUrl: 'https://github.com/vedantaher200/hiremind-ai',
    liveUrl: 'https://hiremind-ai-pearl.vercel.app/',
    docsUrl: null,
    coverAccent: '#2563EB',
    coverCode: 'HM-AI',
    coverPattern: 'neural',
  },
  {
    id: 'sanjivani-admission-rag',
    title: 'Educational RAG Learning Assistant',
    tagline: 'AI-Powered RAG Learning Assistant',
    shortDescription:
      'Local Streamlit RAG assistant for Sanjivani University, Kopargaon — indexing admission PDFs/TXT documents with PyMuPDF, Sentence Transformers, ChromaDB, and Ollama.',
    category: 'AI & Machine Learning',
    status: 'Completed',
    projectContext: 'Applied Generative AI & University Knowledge Retrieval Project',
    problemStatement:
      'Prospective students and parents struggle to locate specific fee, seat, hostel, and eligibility rules inside admission brochures and policy documents.',
    objective:
      'Deliver a private, locally runnable Q&A assistant that retrieves grounded answers directly from Sanjivani University admission documents.',
    contribution:
      'Built the full local RAG pipeline using PyMuPDF, Sentence Transformers, ChromaDB, Ollama, and Streamlit.',
    solution:
      'Local-first RAG pipeline extracting PDF page numbers with PyMuPDF, encoding chunks via all-MiniLM-L6-v2 into ChromaDB, and generating grounded answers with Ollama.',
    features: [
      'Automatic indexing of bundled Sanjivani University admission data',
      'Custom PDF and TXT document upload and chunking via PyMuPDF',
      'Dense semantic retrieval with Sentence Transformers & ChromaDB',
      'Local Ollama LLM inference with source file and page citations',
    ],
    featureBreakdown: {
      implemented: [
        'PDF & TXT document ingestion with PyMuPDF page tracking',
        'Vector embeddings via sentence-transformers/all-MiniLM-L6-v2',
        'Persistent ChromaDB cosine-distance retrieval',
        'Local Ollama chat API integration and Streamlit UI',
      ],
      inDevelopment: [],
      planned: [
        'Public cloud deployment configuration',
      ],
    },
    techStack: [
      'Python',
      'Streamlit',
      'ChromaDB',
      'Sentence Transformers',
      'PyMuPDF',
      'Ollama',
    ],
    groupedTechStack: {
      frontend: ['Streamlit'],
      backend: ['Python'],
      database: ['ChromaDB'],
      aiMl: ['Sentence Transformers', 'Ollama', 'Retrieval-Augmented Generation'],
      toolsInfra: ['PyMuPDF'],
    },
    githubUrl: 'https://github.com/vedantaher200/sanjivani-admission-rag',
    liveUrl: 'https://educational-rag-llm-hle6xfkzstqx9qcwjyrhez.streamlit.app/',
    docsUrl: null,
    coverAccent: '#38BDF8',
    coverCode: 'SA-RAG',
    coverPattern: 'rag',
  },
  {
    id: 'tripwise',
    title: 'TripWise – Travel & Hospitality Booking Platform',
    tagline: 'Travel and Hospitality Tour & Activity Booking Platform',
    shortDescription:
      'Full-stack travel and hospitality platform for discovering destinations, exploring curated tours, concurrency-safe booking, and AI itinerary planning.',
    category: 'Full-Stack Development',
    status: 'Completed',
    projectContext: 'Full-Stack Enterprise Web Application (React + Java Spring Boot + PostgreSQL)',
    problemStatement:
      'Travelers planning trips often face fragmented activity listings without unified availability checks, transactional booking confirmation, and itinerary planning.',
    objective:
      'Create a reliable booking platform connecting a React TypeScript client with a Java Spring Boot REST backend and relational PostgreSQL/H2 persistence.',
    contribution:
      'Developed the React + TypeScript client, Spring Boot REST APIs with JWT security, and PostgreSQL booking persistence.',
    solution:
      'Three-tier architecture pairing React 19 & TypeScript with Java 17 Spring Boot 3, Spring Security JWT, SpringDoc OpenAPI, and transactional seat reservation.',
    features: [
      'Interactive destination, tour, and activity discovery catalog',
      'Concurrency-safe booking and reservation management',
      'Role-based flows for Traveler, Tour Provider, and Admin',
      'AI travel assistant and itinerary generator',
    ],
    featureBreakdown: {
      implemented: [
        'React + TypeScript discovery and booking workflows',
        'Java 17 & Spring Boot 3 REST APIs with Spring Security JWT',
        'Concurrency-safe inventory decrement and PostgreSQL/H2 persistence',
        'Swagger OpenAPI documentation',
      ],
      inDevelopment: [],
      planned: [
        'Public cloud hosting deployment',
      ],
    },
    techStack: ['React', 'TypeScript', 'Java', 'Spring Boot', 'PostgreSQL'],
    groupedTechStack: {
      frontend: ['React', 'TypeScript'],
      backend: ['Java', 'Spring Boot'],
      database: ['PostgreSQL'],
      toolsInfra: ['Postman', 'Git'],
    },
    githubUrl: 'https://github.com/vedantaher200/travel-hospitality-tour-booking-platform',
    liveUrl: null,
    docsUrl: null,
    coverAccent: '#60A5FA',
    coverCode: 'TW-APP',
    coverPattern: 'travel',
  },
  {
    id: 'avr-green',
    title: 'AVR Green',
    tagline: 'Enterprise Multi-Tenant Nursery Management SaaS Platform',
    shortDescription:
      'Mobile-first multi-tenant nursery management and commerce platform featuring centralized inventory, GST PDF invoicing, atomic stock reservation, and order tracking.',
    category: 'Business & Enterprise Systems',
    status: 'Completed',
    projectContext: 'Multi-Tenant Nursery Management SaaS Platform',
    problemStatement:
      'Commercial nurseries struggle with fragmented spreadsheets, stock discrepancies, manual GST invoicing, and limited order visibility.',
    objective:
      'Digitize end-to-end nursery operations with multi-tenant inventory control, RBAC permissions, and mobile-first ordering.',
    contribution:
      'Contributed to the AVR Green Nursery platform architecture combining Flutter mobile workflows with Express.js, PostgreSQL, and Redis.',
    solution:
      'Mobile-first Flutter client backed by a Node.js + Express + TypeScript modular monolith, PostgreSQL multi-tenant RLS schema, and Redis caching.',
    features: [
      'Multi-tenant nursery catalog, batches, and inventory tracking',
      'Role-based permissions and Row Level Security (RLS)',
      'Automated GST-compliant PDF invoicing and order lifecycle',
      'Attendance, expenses, and analytics reporting modules',
    ],
    featureBreakdown: {
      implemented: [
        'Flutter mobile-first UI and navigation architecture',
        'Express.js + TypeScript modular REST API',
        'PostgreSQL multi-tenant schema with RLS and Redis caching',
      ],
      inDevelopment: [],
      planned: [
        'Public production storefront deployment',
      ],
    },
    techStack: ['Flutter', 'TypeScript', 'Express.js', 'PostgreSQL', 'Redis'],
    groupedTechStack: {
      frontend: ['Flutter', 'Dart'],
      backend: ['Node.js', 'Express.js', 'TypeScript'],
      database: ['PostgreSQL', 'Redis'],
    },
    githubUrl: 'https://github.com/vedantaher200/avr-green-nursery-platform',
    liveUrl: null,
    docsUrl: null,
    coverAccent: '#10B981',
    coverCode: 'AVR-GR',
    coverPattern: 'nursery',
  },
  {
    id: 'recoverai',
    title: 'RecoverAI – AI Recovery Platform',
    tagline: 'AI-Powered Payment Revenue Recovery Platform',
    shortDescription:
      'Buildathon platform that detects payment failure spikes, identifies root causes, estimates revenue at risk, and simulates bounded recovery workflows with an audit trail.',
    category: 'AI & Machine Learning',
    status: 'Deployed',
    projectContext: 'Razorpay Buildathon 2026 — AI Revenue Recovery Track',
    problemStatement:
      'Online merchants lose revenue during gateway degradations, bank declines, and retryable failures without clear visibility into root causes or safe recovery actions.',
    objective:
      'Deliver an observe → reason → decide → act → verify revenue recovery dashboard with full auditability on synthetic transaction data.',
    contribution:
      'Built the React + Vite analytics dashboard, FastAPI + SQLAlchemy backend, and deterministic AI recovery decision workflow deployed on Vercel.',
    solution:
      'React + Recharts dashboard paired with a FastAPI + SQLAlchemy backend running an observe-reason-decide-act-verify pipeline with safety policies.',
    features: [
      'KPI dashboard with transaction search, filters, and Recharts analytics',
      'AI Recovery Agent (observe → reason → decide → act → verify)',
      'Incident detection, Recovery Center, and gateway degradation demo mode',
      'Bounded safety policies and full simulated execution audit trail',
    ],
    featureBreakdown: {
      implemented: [
        'React + Vite + Recharts dashboard deployed on Vercel',
        'FastAPI + SQLAlchemy + SQLite/PostgreSQL backend services',
        'Incident detection and deterministic AI recovery engine',
      ],
      inDevelopment: [],
      planned: [],
    },
    techStack: ['React', 'JavaScript', 'Python', 'FastAPI', 'SQLite'],
    groupedTechStack: {
      frontend: ['React', 'JavaScript'],
      backend: ['Python', 'FastAPI'],
      database: ['SQLite', 'PostgreSQL'],
      aiMl: ['Generative AI'],
    },
    githubUrl: 'https://github.com/vedantaher200/recoverai',
    liveUrl: 'https://recoverai-jet.vercel.app/dashboard',
    docsUrl: null,
    coverAccent: '#818CF8',
    coverCode: 'REC-AI',
    coverPattern: 'medical',
  },
  {
    id: 'flower-business-website',
    title: 'Flower Business Website',
    tagline: 'Kamlesh Ful Bhandar — Digital Flower & Decoration Platform',
    shortDescription:
      'Production-deployed full-stack digital storefront and admin platform for Kamlesh Ful Bhandar (Nashik) featuring dynamic product catalogs, event booking calendar, and customer enquiries.',
    category: 'Business & Enterprise Systems',
    status: 'Deployed',
    projectContext: 'Live Commercial Full-Stack Web Platform (Nashik, Maharashtra)',
    problemStatement:
      'Local florists and wedding decorators need dynamic catalog, pricing, celebration-date booking, and enquiry management rather than static brochure pages.',
    objective:
      'Provide a live customer storefront and JWT-protected admin dashboard backed by Express, Prisma ORM, PostgreSQL, and Cloudinary.',
    contribution:
      'Built and deployed the React + TypeScript storefront, Express REST API, Prisma PostgreSQL schema, and Vercel hosting.',
    solution:
      'Full-stack React 18 + Vite + TypeScript frontend connected to a Node.js + Express + Prisma + PostgreSQL backend with Cloudinary image uploads.',
    features: [
      'Dynamic flower & wedding decoration catalog with live availability',
      'Interactive celebration date calendar and customer enquiry flows',
      'JWT-protected admin dashboard for pricing, offers, and review moderation',
      'Deployed live on Vercel',
    ],
    featureBreakdown: {
      implemented: [
        'Responsive React + TypeScript customer storefront on Vercel',
        'Express + TypeScript + Prisma + PostgreSQL backend API',
        'Admin dashboard for products, bookings, reviews, and gallery',
      ],
      inDevelopment: [],
      planned: [],
    },
    techStack: ['React', 'TypeScript', 'Express.js', 'PostgreSQL', 'CSS'],
    groupedTechStack: {
      frontend: ['React', 'TypeScript', 'CSS'],
      backend: ['Node.js', 'Express.js'],
      database: ['PostgreSQL'],
    },
    githubUrl: 'https://github.com/vedantaher200/kamlesh-ful-bhandar',
    liveUrl: 'https://kamlesh-ful-bhandar.vercel.app/',
    docsUrl: null,
    coverAccent: '#38BDF8',
    coverCode: 'FLW-WEB',
    coverPattern: 'floral',
  },
];
