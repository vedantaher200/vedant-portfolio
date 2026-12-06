import type { NavItem, ProfileData } from '../types/portfolio';

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', primary: true },
  { id: 'about', label: 'About', primary: true },
  { id: 'identity', label: 'Engineering × Business', primary: false },
  { id: 'career', label: 'Career', primary: true },
  { id: 'leadership', label: 'Leadership', primary: true },
  { id: 'education', label: 'Education', primary: false },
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
  headline:
    'Incoming AI Engineer at Shortfundly | B.Tech CSE Student | Founder & CFO at AVRMitra',
  heroGreeting: "Hello, I'm Vedant Ramdas Aher.",
  heroBrandTitle: 'Engineering × AI × Startup Leadership',
  heroSubtitle: 'Vedant Aher · Incoming AI Engineer (Shortfundly) · Founder & CFO at AVRMitra',
  heroIntro:
    'Vedant Ramdas Aher, professionally known as Vedant Aher, is a B.Tech Computer Science & Engineering student at Sanjivani University, Kopargaon, an incoming AI Engineer at Shortfundly, Chennai, and Founder & Chief Financial Officer (CFO) at AVRMitra.',
  aboutSummary: [
    'Vedant Ramdas Aher is pursuing a B.Tech in Computer Science & Engineering at Sanjivani University, Kopargaon (Expected Graduation: 2027), focusing on Artificial Intelligence, Generative AI, Retrieval-Augmented Generation (RAG), backend APIs, and full-stack web architecture.',
    'His practical background includes a 2-month software internship at ByteSwap Solutions in Pune and building applied software projects spanning HireMind AI, Educational RAG Learning Assistant, RecoverAI, TripWise, AVR Green Nursery Management System, and Kamlesh Ful Bhandar.',
    'He is an incoming AI Engineer at Shortfundly, Chennai (₹4.5 LPA — Offer Received, pre-joining status) and serves as Founder & Chief Financial Officer (CFO) at AVRMitra, part of the company leadership behind the launch of AJETAS (ajetas.com).',
  ],
  location: 'Kopargaon / Pune, Maharashtra, India',
  githubUrl: 'https://github.com/vedantaher200',
  githubUsername: 'vedantaher200',
  linkedinUrl: 'https://www.linkedin.com/in/vedant-aher-5352b3223',
  instagramUrl: 'https://www.instagram.com/omiee._.96k/',
  email: 'vedantdayal2003@gmail.com',
  avrmitraUrl: 'https://avrmitra.com/',
  avrmitraCfoUrl: 'https://www.avrmitra.com/cfo',
  resumePdfPath: '/resume/Vedant_Ramdas_Aher_Resume.pdf',
  // Set path (e.g. '/images/vedant.jpg') once portrait is added in public/images/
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
      id: 'avrmitra-highlight',
      title: 'Founder & CFO at AVRMitra',
      organization: 'AVRMitra',
      badge: 'AJETAS.com Live',
      meta: ['avrmitra.com/cfo', 'ajetas.com'],
    },
  ],
  avrmitraOrg: {
    name: 'AVRMitra',
    website: 'https://avrmitra.com/',
    type: 'Technology Company',
    ceo: 'Vaibhav More',
    cfo: 'Vedant Ramdas Aher',
    designation: 'Founder & CFO at AVRMitra',
    responsibilities: [
      'Financial Planning',
      'Budgeting',
      'Business Operations',
      'Resource Allocation',
      'Strategic Planning',
    ],
    launchedProduct: {
      name: 'AJETAS',
      website: 'https://www.ajetas.com/',
      status: 'Successfully Launched and Live',
      relationship: 'AJETAS is a product of AVRMitra',
    },
  },
};

export interface SocialProfileLink {
  id: 'linkedin' | 'github' | 'instagram' | 'avrmitra-cfo' | 'email';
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
  {
    id: 'avrmitra-cfo',
    label: 'AVRMitra CFO Profile',
    displayValue: PROFILE.avrmitraCfoUrl,
    url: PROFILE.avrmitraCfoUrl,
    ariaLabel: 'AVRMitra CFO Profile of Vedant Ramdas Aher (opens in a new tab)',
    isExternal: true,
  },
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
