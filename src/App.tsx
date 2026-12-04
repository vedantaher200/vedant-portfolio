import { lazy, Suspense, useCallback, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { About } from './components/About/About';
import { Career } from './components/Career/Career';
import { CommandPalette } from './components/CommandPalette/CommandPalette';
import { DualIdentity } from './components/DualIdentity/DualIdentity';
import { Education } from './components/Education/Education';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Experience } from './components/Experience/Experience';
import { Footer } from './components/Footer/Footer';
import { Hero } from './components/Hero/Hero';
import { Leadership } from './components/Leadership/Leadership';
import { Navbar } from './components/Navbar/Navbar';
import { Skills } from './components/Skills/Skills';
import { NAV_ITEMS } from './data/profile';
import { PROJECTS } from './data/projects';
import { useActiveSection } from './hooks/useActiveSection';
import { useResumeAvailability } from './hooks/useResumeAvailability';
import { useTheme } from './hooks/useTheme';

const Projects = lazy(() =>
  import('./components/Projects/Projects').then((m) => ({ default: m.Projects })),
);
const Workspace = lazy(() =>
  import('./components/Workspace/Workspace').then((m) => ({ default: m.Workspace })),
);
const Credentials = lazy(() =>
  import('./components/Credentials/Credentials').then((m) => ({ default: m.Credentials })),
);
const Journey = lazy(() =>
  import('./components/Journey/Journey').then((m) => ({ default: m.Journey })),
);
const GitHubSection = lazy(() =>
  import('./components/GitHub/GitHubSection').then((m) => ({ default: m.GitHubSection })),
);
const Resume = lazy(() =>
  import('./components/Resume/Resume').then((m) => ({ default: m.Resume })),
);
const Contact = lazy(() =>
  import('./components/Contact/Contact').then((m) => ({ default: m.Contact })),
);
const AIAssistant = lazy(() =>
  import('./components/AIAssistant/AIAssistant').then((m) => ({ default: m.AIAssistant })),
);

const SECTION_IDS = NAV_ITEMS.map((item) => item.id);

function SectionFallback() {
  return (
    <div className="container section" aria-busy="true">
      <div className="glass-card" style={{ padding: '2rem', color: 'var(--text-muted)' }}>
        Loading section...
      </div>
    </div>
  );
}

export function App() {
  const { theme, toggleTheme } = useTheme();
  const activeSection = useActiveSection(SECTION_IDS);
  const pdfAvailable = useResumeAvailability();
  const [commandOpen, setCommandOpen] = useState(false);
  const [resumePreviewOpen, setResumePreviewOpen] = useState(false);
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    function handleGlobalShortcut(event: KeyboardEvent) {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    }
    document.addEventListener('keydown', handleGlobalShortcut);
    return () => document.removeEventListener('keydown', handleGlobalShortcut);
  }, []);

  const handleSelectProjectByTitle = useCallback((projectTitle: string) => {
    const match = PROJECTS.find(
      (p) => p.title.toLowerCase() === projectTitle.toLowerCase(),
    );
    if (!match) return;
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setSelectedProjectId(match.id);
  }, []);

  const handleExternalProjectHandled = useCallback(() => {
    setSelectedProjectId(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <Navbar
          activeSection={activeSection}
          theme={theme}
          onToggleTheme={toggleTheme}
          onOpenCommandPalette={() => setCommandOpen(true)}
          pdfAvailable={pdfAvailable}
        />

        <main id="main-content">
          <Hero
            pdfAvailable={pdfAvailable}
            onOpenCommandPalette={() => setCommandOpen(true)}
          />
          <About />
          <DualIdentity />
          <Career />
          <Leadership />
          <Education />
          <Experience />
          <Skills onSelectProjectByTitle={handleSelectProjectByTitle} />

          <ErrorBoundary>
            <Suspense fallback={<SectionFallback />}>
              <Projects
                externalProjectId={selectedProjectId}
                onExternalProjectHandled={handleExternalProjectHandled}
              />
              <Workspace />
              <Credentials />
              <Journey />
              <GitHubSection />
              <Resume
                pdfAvailable={pdfAvailable}
                previewOpen={resumePreviewOpen}
                onOpenPreview={() => setResumePreviewOpen(true)}
                onClosePreview={() => setResumePreviewOpen(false)}
              />
              <Contact />
            </Suspense>
          </ErrorBoundary>
        </main>

        <Footer />

        <CommandPalette
          open={commandOpen}
          onClose={() => setCommandOpen(false)}
          theme={theme}
          onToggleTheme={toggleTheme}
          pdfAvailable={pdfAvailable}
          onOpenResumePreview={() => setResumePreviewOpen(true)}
        />

        <ErrorBoundary>
          <Suspense fallback={null}>
            <AIAssistant />
          </Suspense>
        </ErrorBoundary>
      </div>
    </MotionConfig>
  );
}

export default App;
