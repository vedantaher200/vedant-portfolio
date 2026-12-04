import { useEffect, useRef, useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Compass,
  ExternalLink,
  FolderGit2,
  X,
} from 'lucide-react';
import { PROJECT_ASSETS } from '../../data/projectAssets';
import { PROJECTS } from '../../data/projects';
import type { ProjectCategory, ProjectItem } from '../../types/portfolio';
import { getStatusBadgeClass } from '../../utils/projectUtils';
import { ProjectVisualFallback, TechPill } from './projectHelpers';

type FilterOption = 'All' | ProjectCategory;

const FILTER_OPTIONS: FilterOption[] = [
  'All',
  'AI & Machine Learning',
  'Full-Stack Development',
  'Business & Enterprise Systems',
];

interface ProjectsProps {
  externalProjectId: string | null;
  onExternalProjectHandled: () => void;
}

export function Projects({ externalProjectId, onExternalProjectHandled }: ProjectsProps) {
  const [activeFilter, setActiveFilter] = useState<FilterOption>('All');
  const [localProject, setLocalProject] = useState<ProjectItem | null>(null);

  const closeBtnRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const externalMatch = externalProjectId
    ? PROJECTS.find((p) => p.id === externalProjectId) ?? null
    : null;
  const activeProject = localProject ?? externalMatch;

  const visibleProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  function openCaseStudy(project: ProjectItem) {
    previousFocusRef.current = document.activeElement as HTMLElement | null;
    setLocalProject(project);
  }

  function closeCaseStudy() {
    setLocalProject(null);
    if (externalProjectId) {
      onExternalProjectHandled();
    }
  }

  useEffect(() => {
    if (!activeProject) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const focusTimer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') {
        setLocalProject(null);
        onExternalProjectHandled();
      }
    }

    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
      previousFocusRef.current?.focus?.();
    };
  }, [activeProject, onExternalProjectHandled]);

  return (
    <section id="projects" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Featured Projects</span>
          <h2 className="section-title">Featured Product &amp; Engineering Showcase</h2>
          <p className="section-subtitle">
            Explore applied AI platforms, full-stack systems, and business applications with
            verified GitHub repositories and live deployments. Select any project title to open its
            case study overview.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Project Categories">
          {FILTER_OPTIONS.map((option) => (
            <button
              key={option}
              type="button"
              role="tab"
              aria-selected={activeFilter === option}
              className={`filter-tab ${activeFilter === option ? 'is-active' : ''}`}
              onClick={() => setActiveFilter(option)}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {visibleProjects.map((project) => {
            const hasLinks = Boolean(project.githubUrl || project.liveUrl);
            const asset = PROJECT_ASSETS[project.id];
            const hasCoverImage = Boolean(asset?.coverImage);

            return (
              <article key={project.id} className="glass-card project-showcase-card">
                <button
                  type="button"
                  className="project-media-trigger"
                  onClick={() => openCaseStudy(project)}
                  aria-label={`Open ${project.title} case study`}
                >
                  <div className="project-media-frame">
                    {hasCoverImage && asset?.coverImage ? (
                      <>
                        <img
                          src={asset.coverImage}
                          alt={asset.coverAlt ?? `${project.title} homepage screenshot`}
                          loading="lazy"
                          className="project-cover-img"
                        />
                        <div className="project-media-overlay">
                          <span className="badge badge-blue">{project.category}</span>
                          <span className={`badge ${getStatusBadgeClass(project.status)}`}>
                            {project.status}
                          </span>
                        </div>
                      </>
                    ) : (
                      <ProjectVisualFallback project={project} />
                    )}
                  </div>
                </button>

                <div className="project-body">
                  <div>
                    <h3 className="project-title">
                      <button
                        type="button"
                        className="project-title-trigger"
                        onClick={() => openCaseStudy(project)}
                      >
                        {project.title}
                      </button>
                    </h3>
                    <p className="project-desc">{project.shortDescription}</p>
                  </div>

                  <div className="tech-pill-list" aria-label="Technologies used">
                    {project.techStack.slice(0, 5).map((tech) => (
                      <TechPill key={tech} name={tech} />
                    ))}
                  </div>

                  {hasLinks && (
                    <div className="project-actions">
                      {project.githubUrl && (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-ghost btn-sm"
                        >
                          <FolderGit2 size={14} aria-hidden="true" />
                          GitHub Repository
                        </a>
                      )}

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-primary btn-sm"
                        >
                          <ExternalLink size={14} aria-hidden="true" />
                          Live Demo
                        </a>
                      )}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && (
        <div
          className="modal-backdrop case-study-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
          onClick={closeCaseStudy}
        >
          <div className="modal-panel case-study-modal" onClick={(e) => e.stopPropagation()}>
            <div className="case-study-header-shell">
              <ProjectVisualFallback project={activeProject} compact />

              <div className="modal-header case-study-title-row">
                <div style={{ minWidth: 0 }}>
                  <div className="case-study-badges-row">
                    <span className="badge badge-blue">{activeProject.category}</span>
                    <span className={`badge ${getStatusBadgeClass(activeProject.status)}`}>
                      {activeProject.status}
                    </span>
                  </div>
                  <h3 id="case-study-title" className="case-study-modal-title">
                    {activeProject.title}
                  </h3>
                  <p className="case-study-modal-desc">{activeProject.shortDescription}</p>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  className="icon-btn case-study-close-btn"
                  onClick={closeCaseStudy}
                  aria-label="Close case study"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            <div className="case-study-scroll-body">
              <div className="case-study-section-stack">
                <div className="case-study-callout">
                  <h4>Project Objective</h4>
                  <p>{activeProject.objective}</p>
                </div>

                <div className="case-study-two-col">
                  <div className="case-study-box">
                    <h4>Problem Statement</h4>
                    <p>{activeProject.problemStatement}</p>
                  </div>
                  <div className="case-study-box">
                    <h4>Implemented / Proposed Solution</h4>
                    <p>{activeProject.solution}</p>
                  </div>
                </div>

                <div className="features-breakdown-grid">
                  {activeProject.featureBreakdown.implemented.length > 0 && (
                    <div className="feature-stage-card is-implemented">
                      <div className="feature-stage-head">
                        <CheckCircle2 size={16} aria-hidden="true" />
                        <h4>Implemented</h4>
                        <span className="badge badge-emerald">
                          {activeProject.featureBreakdown.implemented.length}
                        </span>
                      </div>
                      <ul className="bullet-list">
                        {activeProject.featureBreakdown.implemented.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeProject.featureBreakdown.inDevelopment.length > 0 && (
                    <div className="feature-stage-card is-progress">
                      <div className="feature-stage-head">
                        <Clock size={16} aria-hidden="true" />
                        <h4>In Development</h4>
                        <span className="badge badge-cyan">
                          {activeProject.featureBreakdown.inDevelopment.length}
                        </span>
                      </div>
                      <ul className="bullet-list">
                        {activeProject.featureBreakdown.inDevelopment.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {activeProject.featureBreakdown.planned.length > 0 && (
                    <div className="feature-stage-card is-planned">
                      <div className="feature-stage-head">
                        <Compass size={16} aria-hidden="true" />
                        <h4>Planned</h4>
                        <span className="badge">
                          {activeProject.featureBreakdown.planned.length}
                        </span>
                      </div>
                      <ul className="bullet-list">
                        {activeProject.featureBreakdown.planned.map((item) => (
                          <li key={item}>{item}</li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>

                <div>
                  <h4 style={{ fontSize: '0.96rem', marginBottom: '0.55rem' }}>Technology Stack</h4>
                  <div className="tech-pill-list">
                    {activeProject.techStack.map((tech) => (
                      <TechPill key={tech} name={tech} />
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {(activeProject.githubUrl || activeProject.liveUrl) && (
              <div className="modal-footer-links">
                <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                  Verified Project Links
                </span>
                <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                  {activeProject.githubUrl && (
                    <a
                      href={activeProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-ghost btn-sm"
                    >
                      <FolderGit2 size={15} aria-hidden="true" />
                      GitHub Repository
                    </a>
                  )}
                  {activeProject.liveUrl && (
                    <a
                      href={activeProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-primary btn-sm"
                    >
                      <ExternalLink size={15} aria-hidden="true" />
                      Live Demo
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
