import type { ExperienceItem, JourneyMilestone } from '../types/portfolio';

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'shortfundly',
    organization: 'Shortfundly',
    role: 'Incoming AI Engineer',
    track: 'offer',
    statusBadge: 'Selected / Offer Received',
    location: 'Chennai, Tamil Nadu',
    durationOrPackage: '₹4.5 LPA',
    period: 'Selection / Offer Received',
    description:
      'Incoming AI Engineer at Shortfundly in Chennai. Status reflects an official selection and offer received prior to joining.',
    highlights: [
      'Role: Incoming AI Engineer (Offer Received — ₹4.5 LPA)',
      'Location: Chennai, Tamil Nadu',
      'Status: Offer Received (pre-joining)',
    ],
  },
  {
    id: 'byteswap',
    organization: 'ByteSwap Solutions',
    role: 'Software Engineering Intern',
    track: 'internship',
    statusBadge: '2-Month Internship',
    location: 'Pune, Maharashtra',
    durationOrPackage: '2 Months',
    period: 'Pune, Maharashtra',
    description:
      'Completed a 2-month industry internship at ByteSwap Solutions in Pune, Maharashtra, gaining practical software engineering experience in a professional team environment.',
    highlights: [
      'Organization: ByteSwap Solutions, Pune, Maharashtra',
      'Duration: 2-month industry internship',
    ],
  },
];

export const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'journey-university',
    phase: 'Learn',
    title: 'B.Tech CSE at Sanjivani University',
    subtitle: 'Kopargaon, Maharashtra',
    dateLabel: 'Expected Graduation: 2027',
    category: 'Education',
    description:
      'Building core foundations in computer science, algorithms, databases, full-stack systems, and artificial intelligence (Overall CGPA: 7.00 · Second Year: 7.14 · Third Year: 7.00).',
  },
  {
    id: 'journey-byteswap',
    phase: 'Learn',
    title: 'ByteSwap Solutions Internship',
    subtitle: 'Pune, Maharashtra · 2-Month Internship',
    dateLabel: '2-Month Industry Track',
    category: 'Internship',
    description:
      'Completed a 2-month software internship at ByteSwap Solutions in Pune, translating classroom engineering fundamentals into real workplace workflows.',
  },
  {
    id: 'journey-projects',
    phase: 'Build',
    title: 'AI & Full-Stack Software Projects',
    subtitle: 'Applied Engineering Portfolio',
    dateLabel: 'Academic & Personal Systems',
    category: 'Projects',
    description:
      'Designed and built practical software projects including HireMind AI, Educational RAG Learning Assistant, TripWise, AVR Green, RecoverAI, and Kamlesh Ful Bhandar.',
  },
  {
    id: 'journey-shortfundly',
    phase: 'Career',
    title: 'Incoming AI Engineer — Shortfundly',
    subtitle: 'Chennai, Tamil Nadu · ₹4.5 LPA',
    dateLabel: 'Offer Received · Pre-Joining',
    category: 'Career Offer',
    description:
      'Incoming AI Engineer at Shortfundly, Chennai with a ₹4.5 LPA compensation offer (Offer Received — pre-joining status).',
  },
  {
    id: 'journey-graduation',
    phase: 'Learn',
    title: 'Expected B.Tech Graduation',
    subtitle: 'Sanjivani University, Kopargaon',
    dateLabel: '2027 (Expected)',
    category: 'Education',
    description:
      'Targeted completion of B.Tech in Computer Science & Engineering, continuing into software engineering and applied AI.',
  },
];
