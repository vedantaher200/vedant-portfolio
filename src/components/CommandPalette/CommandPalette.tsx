import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Briefcase,
  Compass,
  Cpu,
  Download,
  FileText,
  FolderGit2,
  Home,
  Layers,
  Mail,
  Moon,
  Search,
  Sun,
  Terminal,
  User,
  X,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';
import type { NavSectionId, ThemeMode } from '../../types/portfolio';

interface CommandAction {
  id: string;
  label: string;
  group: 'Navigate' | 'Explore' | 'Actions';
  keywords: string;
  icon: typeof Home;
  run: () => void;
}

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  theme: ThemeMode;
  onToggleTheme: () => void;
  pdfAvailable: boolean;
  onOpenResumePreview: () => void;
}

function navigateToSection(id: NavSectionId) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    window.history.replaceState(null, '', `#${id}`);
  }
}

export function CommandPalette(props: CommandPaletteProps) {
  if (!props.open) return null;
  return <CommandPaletteDialog {...props} />;
}

function CommandPaletteDialog({
  onClose,
  theme,
  onToggleTheme,
  pdfAvailable,
  onOpenResumePreview,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previouslyFocusedRef = useRef<HTMLElement | null>(null);

  const actions = useMemo<CommandAction[]>(() => {
    const base: CommandAction[] = [
      {
        id: 'go-home',
        label: 'Go to Home',
        group: 'Navigate',
        keywords: 'home hero top overview vedant',
        icon: Home,
        run: () => navigateToSection('home'),
      },
      {
        id: 'go-about',
        label: 'Go to About',
        group: 'Navigate',
        keywords: 'about biography background sanjivani',
        icon: User,
        run: () => navigateToSection('about'),
      },
      {
        id: 'go-identity',
        label: 'Open Engineering × Business Identity',
        group: 'Explore',
        keywords: 'engineering business dual identity cfo ai',
        icon: Layers,
        run: () => navigateToSection('identity'),
      },
      {
        id: 'go-career',
        label: 'Open Career & Shortfundly Offer',
        group: 'Navigate',
        keywords: 'career shortfundly offer 4.5 lpa chennai avrmitra',
        icon: Briefcase,
        run: () => navigateToSection('career'),
      },
      {
        id: 'go-skills',
        label: 'Open Interactive Skills Explorer',
        group: 'Explore',
        keywords: 'skills tech stack python react spring boot rag ollama',
        icon: Cpu,
        run: () => navigateToSection('skills'),
      },
      {
        id: 'go-projects',
        label: 'Open Project Case Studies',
        group: 'Explore',
        keywords: 'projects hiremind tripwise rag avr green recoverai flower',
        icon: FolderGit2,
        run: () => navigateToSection('projects'),
      },
      {
        id: 'go-journey',
        label: 'Open Build → Learn → Lead Journey',
        group: 'Explore',
        keywords: 'journey timeline milestones byteswap sanjivani',
        icon: Compass,
        run: () => navigateToSection('journey'),
      },
      {
        id: 'go-workspace',
        label: 'Open Interactive Terminal Workspace',
        group: 'Explore',
        keywords: 'workspace terminal cli desk',
        icon: Terminal,
        run: () => navigateToSection('workspace'),
      },
      {
        id: 'go-github',
        label: 'Open GitHub Integration',
        group: 'Explore',
        keywords: 'github repositories vedantaher200 open source',
        icon: FolderGit2,
        run: () => navigateToSection('github'),
      },
      {
        id: 'go-contact',
        label: 'Open Contact Section',
        group: 'Navigate',
        keywords: 'contact message email avrmitra github',
        icon: Mail,
        run: () => navigateToSection('contact'),
      },
      {
        id: 'action-preview-cv',
        label: 'Preview Resume / CV Summary',
        group: 'Actions',
        keywords: 'resume cv preview summary',
        icon: FileText,
        run: () => {
          navigateToSection('resume');
          onOpenResumePreview();
        },
      },
      {
        id: 'action-theme',
        label: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        group: 'Actions',
        keywords: 'theme dark light mode appearance',
        icon: theme === 'dark' ? Sun : Moon,
        run: () => onToggleTheme(),
      },
    ];

    if (pdfAvailable) {
      base.splice(10, 0, {
        id: 'action-download-resume',
        label: 'Download Resume (PDF)',
        group: 'Actions',
        keywords: 'download resume pdf cv',
        icon: Download,
        run: () => {
          const link = document.createElement('a');
          link.href = PROFILE.resumePdfPath;
          link.download = 'Vedant_Ramdas_Aher_Resume.pdf';
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
        },
      });
    }

    return base;
  }, [onOpenResumePreview, onToggleTheme, pdfAvailable, theme]);

  const filteredActions = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return actions;
    return actions.filter(
      (action) =>
        action.label.toLowerCase().includes(q) || action.keywords.toLowerCase().includes(q),
    );
  }, [actions, query]);

  useEffect(() => {
    previouslyFocusedRef.current = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 20);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      previouslyFocusedRef.current?.focus?.();
    };
  }, []);

  const safeIndex = Math.min(activeIndex, Math.max(filteredActions.length - 1, 0));

  function executeAction(action: CommandAction) {
    onClose();
    window.setTimeout(() => {
      action.run();
    }, 30);
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLDivElement>) {
    if (event.key === 'Escape') {
      event.preventDefault();
      onClose();
      return;
    }

    if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (filteredActions.length === 0) return;
      setActiveIndex((prev) => (prev + 1) % filteredActions.length);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (filteredActions.length === 0) return;
      setActiveIndex((prev) => (prev - 1 + filteredActions.length) % filteredActions.length);
    } else if (event.key === 'Enter') {
      const selected = filteredActions[safeIndex];
      if (selected) {
        event.preventDefault();
        executeAction(selected);
      }
    }
  }

  return (
    <div
      className="modal-backdrop command-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Personal Command Palette"
      onClick={onClose}
      onKeyDown={handleKeyDown}
    >
      <div className="command-palette" onClick={(e) => e.stopPropagation()}>
        <div className="command-search-row">
          <Search size={18} style={{ color: 'var(--electric-blue)', flexShrink: 0 }} aria-hidden="true" />
          <label htmlFor="command-palette-input" className="sr-only">
            Search navigation and portfolio actions
          </label>
          <input
            ref={inputRef}
            id="command-palette-input"
            type="text"
            className="command-search-input"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActiveIndex(0);
            }}
            placeholder="Jump to section or run an action (Projects, Skills, Career, GitHub)..."
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-listbox"
            aria-activedescendant={filteredActions[safeIndex]?.id}
            autoComplete="off"
          />
          <button
            type="button"
            className="icon-btn"
            onClick={onClose}
            aria-label="Close command palette"
          >
            <X size={16} />
          </button>
        </div>

        <div id="command-palette-listbox" className="command-results" role="listbox">
          {filteredActions.length === 0 ? (
            <div className="command-empty">
              No matching command found for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            filteredActions.map((action, index) => {
              const Icon = action.icon;
              const isSelected = index === safeIndex;
              return (
                <button
                  key={action.id}
                  id={action.id}
                  type="button"
                  role="option"
                  aria-selected={isSelected}
                  className={`command-option ${isSelected ? 'is-selected' : ''}`}
                  onMouseEnter={() => setActiveIndex(index)}
                  onClick={() => executeAction(action)}
                >
                  <span className="command-option-left">
                    <Icon size={16} aria-hidden="true" />
                    <span>{action.label}</span>
                  </span>
                  <span className="command-option-right">
                    <span className="badge">{action.group}</span>
                    <ArrowRight size={14} aria-hidden="true" />
                  </span>
                </button>
              );
            })
          )}
        </div>

        <div className="command-footer mono">
          <span>↑↓ Navigate</span>
          <span>↵ Open</span>
          <span>Esc Close</span>
        </div>
      </div>
    </div>
  );
}
