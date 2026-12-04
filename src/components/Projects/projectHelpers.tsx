import type { CSSProperties } from 'react';
import {
  BookOpenCheck,
  BrainCircuit,
  Building2,
  Code2,
  Compass,
  Cpu,
  Database,
  Flower2,
  Fuel,
  Globe,
  HeartPulse,
  Monitor,
  Server,
  Sprout,
  Terminal,
  Wrench,
} from 'lucide-react';
import type { ProjectItem } from '../../types/portfolio';
import { getStatusBadgeClass } from '../../utils/projectUtils';

function renderDomainIcon(pattern: ProjectItem['coverPattern']) {
  switch (pattern) {
    case 'neural':
      return <BrainCircuit size={24} />;
    case 'rag':
      return <BookOpenCheck size={24} />;
    case 'travel':
      return <Compass size={24} />;
    case 'nursery':
      return <Sprout size={24} />;
    case 'medical':
      return <HeartPulse size={24} />;
    case 'energy':
      return <Fuel size={24} />;
    case 'floral':
      return <Flower2 size={24} />;
    case 'construct':
      return <Building2 size={24} />;
  }
}

function renderTechIcon(techName: string) {
  const name = techName.toLowerCase();
  if (
    name.includes('react') ||
    name.includes('flutter') ||
    name.includes('html') ||
    name.includes('css') ||
    name.includes('streamlit')
  ) {
    return <Monitor size={13} aria-hidden="true" />;
  }
  if (
    name.includes('typescript') ||
    name.includes('javascript') ||
    name.includes('python') ||
    name.includes('java')
  ) {
    return <Code2 size={13} aria-hidden="true" />;
  }
  if (
    name.includes('fastapi') ||
    name.includes('spring') ||
    name.includes('node') ||
    name.includes('express') ||
    name.includes('supabase')
  ) {
    return <Server size={13} aria-hidden="true" />;
  }
  if (
    name.includes('postgres') ||
    name.includes('mysql') ||
    name.includes('sqlite') ||
    name.includes('redis') ||
    name.includes('chromadb') ||
    name.includes('firebase')
  ) {
    return <Database size={13} aria-hidden="true" />;
  }
  if (
    name.includes('nlp') ||
    name.includes('ollama') ||
    name.includes('generative') ||
    name.includes('machine learning') ||
    name.includes('sentence') ||
    name.includes('rag')
  ) {
    return <Cpu size={13} aria-hidden="true" />;
  }
  if (name.includes('git') || name.includes('postman') || name.includes('pymupdf')) {
    return <Wrench size={13} aria-hidden="true" />;
  }
  if (name.includes('web')) {
    return <Globe size={13} aria-hidden="true" />;
  }
  return <Terminal size={13} aria-hidden="true" />;
}

export function TechPill({ name }: { name: string }) {
  return (
    <span className="tech-icon-pill">
      {renderTechIcon(name)}
      <span>{name}</span>
    </span>
  );
}

export function ProjectVisualFallback({
  project,
  compact = false,
}: {
  project: ProjectItem;
  compact?: boolean;
}) {
  return (
    <div
      className={`project-identity-fallback ${compact ? 'is-compact' : ''}`}
      style={{ '--project-accent': project.coverAccent } as CSSProperties}
    >
      <div className="project-identity-grid" aria-hidden="true" />
      <div className="project-identity-accent-bar" aria-hidden="true" />

      <div className="project-identity-top">
        <span className="badge badge-blue">{project.category}</span>
        <span className={`badge ${getStatusBadgeClass(project.status)}`}>{project.status}</span>
      </div>

      {!compact && (
        <div className="project-identity-center">
          <div className="project-domain-emblem" aria-hidden="true">
            {renderDomainIcon(project.coverPattern)}
          </div>
          <div className="project-identity-titles">
            <span className="mono project-identity-code">{project.coverCode}</span>
            <span className="project-identity-tagline">{project.tagline}</span>
          </div>
        </div>
      )}

      {!compact && (
        <div className="project-identity-footer">
          <span className="mono">Product Identity Preview</span>
        </div>
      )}
    </div>
  );
}
