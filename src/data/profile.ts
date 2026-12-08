import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', primary: true },
  { id: 'about', label: 'About', primary: true },
  { id: 'career', label: 'Career', primary: true },
  { id: 'education', label: 'Education', primary: true },
  { id: 'experience', label: 'Experience', primary: true },
  { id: 'skills', label: 'Skills', primary: true },
  { id: 'projects', label: 'Projects', primary: true },
  { id: 'workspace', label: 'Workspace', primary: false },
  { id: 'achievements', label: 'Achievements', primary: false },
  { id: 'certifications', label: 'Certifications', primary: false },
  { id: 'journey', label: 'Journey', primary: true },
  { id: 'github', label: 'GitHub', primary: false },
  { id: 'resume', label: 'Resume', primary: false },
  { id: 'contact', label: 'Contact', primary: true },
];

export const PROFILE: ProfileData = {
  fullName: 'Vedant Ramdas Aher',
  shortName: 'Vedant Aher',
  headline: 'B.Tech Computer Science & Engineering Student | Incoming AI Engineer',
  heroGreeting: "Hello, I'm Vedant Ramdas Aher.",
  heroBrandTitle: 'B.Tech CSE · Sanjivani University · Incoming AI Engineer',
  heroSubtitle: 'Vedant Aher · B.Tech Computer Science & Engineering Student · Incoming AI Engineer',
  heroIntro:
    'Vedant Ramdas Aher, known as Vedant Aher, is a B.Tech Computer Science & Engineering student at Sanjivani University, Kopargaon (Expected 2027), and an incoming AI Engineer at Shortfundly, Chennai — building practical AI and full-stack software projects.',
  aboutSummary: [
    'Vedant Ramdas Aher is pursuing a B.Tech in Computer Science & Engineering at Sanjivani University, Kopargaon (Expected Graduation: 2027, CGPA: 7.00), focusing on core computer science, backend APIs, full-stack web architecture, and applied AI.',
    'His practical background includes a 2-month software internship at ByteSwap Solutions in Pune and building software projects including HireMind AI, Educational RAG Learning Assistant, RecoverAI, TripWise, AVR Green Nursery Management System, and Kamlesh Ful Bhandar.',
    'He has been selected as an Incoming AI Engineer at Shortfundly, Chennai (₹4.5 LPA — Offer Received, pre-joining status).',
  ],
  location: 'Kopargaon / Pune, Maharashtra, India',
  githubUrl: 'https://github.com/vedantaher200',
  githubUsername: 'vedantaher200',
  linkedinUrl: 'https://www.linkedin.com/in/vedant-aher-5352b3223',
  instagramUrl: 'https://www.instagram.com/omiee._.96k/',
  email: 'vedantdayal2003@gmail.com',
  resumePdfPath: '/resume/Vedant_Ramdas_Aher_Resume.pdf',
  profilePhotoUrl: '/images/vedant-aher-profile.webp',
  highlights: [
    {
      id: 'shortfundly-highlight',
      title: 'Incoming AI Engineer – Shortfundly',
      organization: 'Shortfundly',
      badge: 'Offer Received · Pre-Joining',
      meta: ['₹4.5 LPA', 'Chennai, India'],
    },
    {
      id: 'sanjivani-cse-highlight',
      title: 'B.Tech CSE – Sanjivani University',
      organization: 'Sanjivani University',
      badge: 'Expected Graduation: 2027',
      meta: ['CGPA: 7.00', 'Kopargaon, India'],
    },
  ],
};

export interface SocialProfileLink {
  id: 'linkedin' | 'github' | 'instagram' | 'email';
  label: string;
  displayValue: string;
  url: string;
  ariaLabel: string;
  isExternal: boolean;
}

export const SOCIAL_PROFILES: SocialProfileLink[] = [
  ...(PROFILE.linkedinUrl
    ? [
        {
          id: 'linkedin' as const,
          label: 'LinkedIn',
          displayValue: PROFILE.linkedinUrl,
          url: PROFILE.linkedinUrl,
          ariaLabel: 'LinkedIn profile of Vedant Ramdas Aher (opens in a new tab)',
          isExternal: true,
        },
      ]
    : []),
  {
    id: 'github',
    label: 'GitHub',
    displayValue: PROFILE.githubUrl,
    url: PROFILE.githubUrl,
    ariaLabel: 'GitHub profile of Vedant Ramdas Aher (opens in a new tab)',
    isExternal: true,
  },
  ...(PROFILE.instagramUrl
    ? [
        {
          id: 'instagram' as const,
          label: 'Instagram',
          displayValue: PROFILE.instagramUrl,
          url: PROFILE.instagramUrl,
          ariaLabel: 'Instagram profile of Vedant Ramdas Aher (opens in a new tab)',
          isExternal: true,
        },
      ]
    : []),
  ...(PROFILE.email
    ? [
        {
          id: 'email' as const,
          label: 'Email',
          displayValue: PROFILE.email,
          url: `mailto:${PROFILE.email}`,
          ariaLabel: `Send email to ${PROFILE.email}`,
          isExternal: false,
        },
      ]
    : []),
];
