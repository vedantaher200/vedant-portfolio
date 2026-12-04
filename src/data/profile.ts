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
  headline: 'AI Engineer | Full-Stack Developer | Founder & CFO at AVRMitra',
  heroGreeting: "Hello, I'm Vedant Aher.",
  heroBrandTitle: 'Engineering × AI × Startup Leadership',
  heroSubtitle: 'AI Engineer · Full-Stack Developer · Founder & CFO at AVRMitra',
  heroIntro:
    "I'm a Computer Science Engineering student focused on Artificial Intelligence, Generative AI, Machine Learning, and Full-Stack Development — building practical software systems alongside serving as Founder & CFO at AVRMitra.",
  aboutSummary: [
    'I am pursuing a B.Tech in Computer Science & Engineering at Sanjivani University, Kopargaon (Expected Graduation: 2027), building engineering depth across Artificial Intelligence, Retrieval-Augmented Generation, backend APIs, and full-stack web architecture.',
    'My practical experience includes a 2-month software internship at ByteSwap Solutions in Pune and designing applied software platforms spanning AI recruitment intelligence, university admission RAG assistants, travel booking workflows, and business operations systems.',
    'I have been selected as an AI Engineer at Shortfundly (₹4.5 LPA, Chennai — Offer Received) and serve as Founder & CFO at AVRMitra, part of the company leadership behind the launch of AJETAS (ajetas.com).',
  ],
  location: 'Kopargaon / Pune, Maharashtra, India',
  githubUrl: 'https://github.com/vedantaher200',
  githubUsername: 'vedantaher200',
  linkedinUrl: 'https://www.linkedin.com/in/vedant-aher-5352b3223',
  instagramUrl: 'https://www.instagram.com/omiee._.96k/',
  // Set verified public email below when ready to publish
  email: null,
  avrmitraUrl: 'https://avrmitra.com/',
  resumePdfPath: '/resume/Vedant_Ramdas_Aher_Resume.pdf',
  // Set path (e.g. '/images/vedant.jpg') once portrait is added in public/images/
  profilePhotoUrl: '/images/vedant-aher-profile.webp',
  highlights: [
    {
      id: 'shortfundly-highlight',
      title: 'AI Engineer – Shortfundly',
      organization: 'Shortfundly',
      badge: 'Selected / Offer Received',
      meta: ['₹4.5 LPA', 'Chennai, India'],
    },
    {
      id: 'avrmitra-highlight',
      title: 'Founder & CFO at AVRMitra',
      organization: 'AVRMitra',
      badge: 'AJETAS.com Live',
      meta: ['avrmitra.com', 'ajetas.com'],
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
  id: 'github' | 'linkedin' | 'instagram';
  label: string;
  url: string;
  ariaLabel: string;
}

export const SOCIAL_PROFILES: SocialProfileLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    url: PROFILE.githubUrl,
    ariaLabel: 'GitHub profile (opens in a new tab)',
  },
  ...(PROFILE.linkedinUrl
    ? [
        {
          id: 'linkedin' as const,
          label: 'LinkedIn',
          url: PROFILE.linkedinUrl,
          ariaLabel: 'LinkedIn profile (opens in a new tab)',
        },
      ]
    : []),
  ...(PROFILE.instagramUrl
    ? [
        {
          id: 'instagram' as const,
          label: 'Instagram',
          url: PROFILE.instagramUrl,
          ariaLabel: 'Instagram profile (opens in a new tab)',
        },
      ]
    : []),
];
