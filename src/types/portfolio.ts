export type ThemeMode = 'dark' | 'light';

export type NavSectionId =
  | 'home'
  | 'about'
  | 'identity'
  | 'career'
  | 'leadership'
  | 'education'
  | 'experience'
  | 'skills'
  | 'projects'
  | 'workspace'
  | 'achievements'
  | 'certifications'
  | 'journey'
  | 'github'
  | 'resume'
  | 'contact';

export interface NavItem {
  id: NavSectionId;
  label: string;
  primary?: boolean;
}

export interface CareerHighlight {
  id: string;
  title: string;
  organization: string;
  badge: string;
  meta: string[];
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  headline: string;
  heroGreeting: string;
  heroBrandTitle: string;
  heroSubtitle: string;
  heroIntro: string;
  aboutSummary: string[];
  location: string;
  githubUrl: string;
  githubUsername: string;
  linkedinUrl: string | null;
  instagramUrl: string | null;
  email: string | null;
  avrmitraUrl: string;
  avrmitraCfoUrl: string;
  resumePdfPath: string;
  profilePhotoUrl: string | null;
  highlights: CareerHighlight[];
  avrmitraOrg: {
    name: string;
    website: string;
    type: string;
    ceo: string;
    cfo: string;
    designation: string;
    responsibilities: string[];
    launchedProduct: {
      name: string;
      website: string;
      status: string;
      relationship: string;
    };
  };
}

export interface CgpaMetric {
  label: string;
  value: string;
  sublabel: string;
}

export interface EducationData {
  degree: string;
  field: string;
  institution: string;
  location: string;
  expectedGraduation: string;
  overallCgpa: string;
  cgpaMetrics: CgpaMetric[];
}

export interface ExperienceItem {
  id: string;
  organization: string;
  role: string;
  track: 'offer' | 'internship' | 'leadership';
  statusBadge: string;
  location: string;
  durationOrPackage: string;
  period: string;
  description: string;
  highlights: string[];
  websiteUrl?: string;
  websiteLabel?: string;
  profileUrl?: string;
  profileLabel?: string;
  productUrl?: string;
  productLabel?: string;
  productStatus?: string;
}

export type JourneyPhase = 'Learn' | 'Build' | 'Lead';

export interface JourneyMilestone {
  id: string;
  phase: JourneyPhase;
  title: string;
  subtitle: string;
  dateLabel: string;
  category: 'Education' | 'Internship' | 'Projects' | 'Leadership' | 'Career Offer';
  description: string;
}

export type SkillCategory =
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'AI & Machine Learning'
  | 'AI Tools'
  | 'Database'
  | 'Developer Tools';

export interface SkillItem {
  id: string;
  name: string;
  category: SkillCategory;
  description: string;
  relevantProjects: string[];
  relatedSkills: string[];
  usage: string;
}

export type ProjectCategory =
  | 'AI & Machine Learning'
  | 'Full-Stack Development'
  | 'Business & Enterprise Systems';

export type ProjectStatus = 'Completed' | 'Deployed' | 'Prototype' | 'In Development';

export interface ArchitectureNode {
  stage: string;
  layer: 'Frontend' | 'Backend' | 'AI / ML' | 'Database' | 'Ingestion' | 'Client';
  tech: string;
  detail: string;
  flowLabel?: string;
}

export interface ProjectScreenshot {
  src: string;
  alt: string;
  caption: string;
}

export interface FeatureBreakdown {
  implemented: string[];
  inDevelopment: string[];
  planned: string[];
}

export interface GroupedTechStack {
  frontend?: string[];
  backend?: string[];
  database?: string[];
  aiMl?: string[];
  toolsInfra?: string[];
}

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  shortDescription: string;
  category: ProjectCategory;
  status: ProjectStatus;
  projectContext: string;
  problemStatement: string;
  objective: string;
  contribution: string;
  solution: string;
  features: string[];
  featureBreakdown: FeatureBreakdown;
  techStack: string[];
  groupedTechStack: GroupedTechStack;
  architecture?: ArchitectureNode[];
  architectureSummary?: string;
  architectureNote?: string;
  githubUrl: string | null;
  liveUrl: string | null;
  docsUrl?: string | null;
  coverAccent: string;
  coverCode: string;
  coverPattern: 'neural' | 'rag' | 'medical' | 'travel' | 'nursery' | 'energy' | 'floral' | 'construct';
}

export interface CredentialItem {
  id: string;
  title: string;
  issuer: string;
  category:
    | 'Certifications'
    | 'Internship Certificates'
    | 'Hackathons'
    | 'Workshops'
    | 'Technical Competitions'
    | 'Academic Achievements';
  dateLabel: string;
  summary: string;
  documentUrl: string | null;
  verified: boolean;
}

export interface GitHubRepo {
  id: number;
  name: string;
  description: string | null;
  html_url: string;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  updated_at: string;
  fork: boolean;
}

export interface GitHubProfile {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  html_url: string;
  avatar_url: string;
}
