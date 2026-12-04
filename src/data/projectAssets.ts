import type { ProjectScreenshot } from '../types/portfolio';

export interface ProjectAssetEntry {
  coverImage: string | null;
  coverAlt?: string;
  screenshots: ProjectScreenshot[];
}

/**
 * Clean asset registry for project screenshots and UI previews.
 * Place real screenshots under `public/images/projects/<project-id>/`
 * and list their public paths here without modifying component code.
 */
export const PROJECT_ASSETS: Record<string, ProjectAssetEntry> = {
  'hiremind-ai': {
    coverImage: '/images/projects/hiremind-ai/hiremind-ai-homepage.png',
    coverAlt: 'HireMind AI homepage showcasing AI-powered recruitment intelligence, candidate and recruiter workflows',
    screenshots: [],
  },
  'sanjivani-admission-rag': {
    coverImage: '/images/projects/sanjivani-admission-rag/educational-rag-learning-assistant.png',
    coverAlt: 'Educational RAG Learning Assistant Streamlit interface',
    screenshots: [],
  },
  tripwise: {
    coverImage: '/images/projects/tripwise/tripwise-homepage.png',
    coverAlt: 'TripWise travel and hospitality tour booking platform homepage',
    screenshots: [],
  },
  'avr-green': {
    coverImage: '/images/projects/avr-green/avr-green-login.png',
    coverAlt: 'AVR GREEN NURSERY login screen showing Farmer / Customer and Nursery / Staff workspaces',
    screenshots: [],
  },
  recoverai: {
    coverImage: '/images/projects/recoverai/recoverai-dashboard.png',
    coverAlt: 'RecoverAI AI Recovery Platform dashboard showing Revenue Recovery Overview',
    screenshots: [],
  },
  'flower-business-website': {
    coverImage: '/images/projects/flower-business-website/kamlesh-flowers-homepage.png',
    coverAlt: 'Kamlesh Flowers (Kamlesh Ful Bhandar) homepage showing floral and wedding decoration services in Nashik',
    screenshots: [],
  },
};
