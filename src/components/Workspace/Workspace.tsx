import { useEffect, useRef, useState } from 'react';
import { Coffee, Eraser, Laptop, Terminal } from 'lucide-react';
import { EDUCATION } from '../../data/education';
import { EXPERIENCES } from '../../data/experience';
import { PROFILE } from '../../data/profile';
import { PROJECTS } from '../../data/projects';
import { SKILL_CATEGORIES, SKILLS } from '../../data/skills';

interface TerminalLine {
  id: number;
  command?: string;
  output: string;
  isError?: boolean;
}

const AVAILABLE_COMMANDS = [
  'help',
  'about',
  'skills',
  'projects',
  'experience',
  'education',
  'contact',
  'github',
  'clear',
];

function evaluateCommand(rawInput: string): { output: string; isError?: boolean } {
  const cmd = rawInput.trim().toLowerCase();

  switch (cmd) {
    case 'help':
      return {
        output: [
          'Available portfolio commands:',
          '  help        Show available commands',
          '  about       Display Vedant Ramdas Aher profile summary',
          '  skills      List verified programming, AI & full-stack skills',
          '  projects    Show portfolio projects with development status',
          '  experience  Show Shortfundly offer, ByteSwap internship & Founder & CFO at AVRMitra',
          '  education   Show B.Tech CSE details and CGPA breakdown',
          '  contact     Display verified profile and organization links',
          '  github      Show GitHub profile handle and repository link',
          '  clear       Clear terminal output history',
        ].join('\n'),
      };

    case 'about':
      return {
        output: `${PROFILE.fullName}\nRole: ${PROFILE.headline}\nLocation: ${PROFILE.location}\n\n${PROFILE.heroIntro}`,
      };

    case 'skills':
      return {
        output: SKILL_CATEGORIES.map((category) => {
          const names = SKILLS.filter((s) => s.category === category).map((s) => s.name);
          return `[${category}]\n  ${names.join(', ')}`;
        }).join('\n'),
      };

    case 'projects':
      return {
        output: PROJECTS.map(
          (p, index) => `${index + 1}. ${p.title} (${p.status}) — ${p.tagline}`,
        ).join('\n'),
      };

    case 'experience':
      return {
        output: EXPERIENCES.map(
          (exp) =>
            `• ${exp.organization} — ${exp.role} [${exp.statusBadge}]\n  ${exp.location} | ${exp.durationOrPackage}`,
        ).join('\n\n'),
      };

    case 'education':
      return {
        output: [
          `${EDUCATION.degree} in ${EDUCATION.field}`,
          `${EDUCATION.institution}, ${EDUCATION.location}`,
          `Expected Graduation: ${EDUCATION.expectedGraduation}`,
          `Overall CGPA: ${EDUCATION.overallCgpa} | Second Year: 7.14 | Third Year: 7.00`,
        ].join('\n'),
      };

    case 'contact': {
      const lines = [
        `GitHub:   ${PROFILE.githubUrl}`,
        `AVRMitra: ${PROFILE.avrmitraUrl} (${PROFILE.avrmitraOrg.designation} · CEO: ${PROFILE.avrmitraOrg.ceo})`,
        `AJETAS:   ${PROFILE.avrmitraOrg.launchedProduct.website} (${PROFILE.avrmitraOrg.launchedProduct.relationship})`,
      ];
      if (PROFILE.linkedinUrl) lines.push(`LinkedIn: ${PROFILE.linkedinUrl}`);
      if (PROFILE.instagramUrl) lines.push(`Instagram: ${PROFILE.instagramUrl}`);
      if (PROFILE.email) lines.push(`Email:    ${PROFILE.email}`);
      lines.push('Direct inquiry form is available in the #contact section.');
      return { output: lines.join('\n') };
    }

    case 'github':
      return {
        output: `GitHub Profile: ${PROFILE.githubUrl}\nUsername: @${PROFILE.githubUsername}\nUse the GitHub section (#github) to inspect live public API data.`,
      };

    default:
      return {
        output: `Unknown command: "${rawInput}". This is a simulated portfolio terminal — type "help" to list supported commands.`,
        isError: true,
      };
  }
}

export function Workspace() {
  const [lines, setLines] = useState<TerminalLine[]>([
    {
      id: 1,
      output:
        'Vedant Aher Portfolio CLI Simulation — connected to verified portfolio records.\nType "help" or tap a quick command below.',
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [history, setHistory] = useState<string[]>([]);
  const [historyIndex, setHistoryIndex] = useState<number>(-1);
  const bodyRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const nextIdRef = useRef(2);

  useEffect(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, [lines]);

  function runCommand(commandText: string) {
    const trimmed = commandText.trim();
    if (!trimmed) return;

    setHistory((prev) => [trimmed, ...prev]);
    setHistoryIndex(-1);

    if (trimmed.toLowerCase() === 'clear') {
      setLines([
        {
          id: nextIdRef.current++,
          output: 'Terminal cleared. Type "help" to view available commands.',
        },
      ]);
      return;
    }

    const result = evaluateCommand(trimmed);
    setLines((prev) => [
      ...prev,
      {
        id: nextIdRef.current++,
        command: trimmed,
        output: result.output,
        isError: result.isError,
      },
    ]);
  }

  function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    runCommand(inputValue);
    setInputValue('');
  }

  function handleKeyDown(event: React.KeyboardEvent<HTMLInputElement>) {
    if (event.key === 'ArrowUp') {
      event.preventDefault();
      if (history.length === 0) return;
      const nextIdx = Math.min(historyIndex + 1, history.length - 1);
      setHistoryIndex(nextIdx);
      setInputValue(history[nextIdx] ?? '');
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      if (historyIndex <= 0) {
        setHistoryIndex(-1);
        setInputValue('');
      } else {
        const nextIdx = historyIndex - 1;
        setHistoryIndex(nextIdx);
        setInputValue(history[nextIdx] ?? '');
      }
    }
  }

  return (
    <section id="workspace" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Developer Workspace</span>
          <h2 className="section-title">Developer Desk &amp; Portfolio Terminal</h2>
          <p className="section-subtitle">
            An interactive portfolio CLI simulation backed by verified profile records with command
            history and keyboard navigation.
          </p>
        </div>

        <div className="glass-card desk-environment">
          <div className="desk-props-column">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <span className="badge badge-blue" style={{ width: 'fit-content' }}>
                <Laptop size={13} aria-hidden="true" /> Workstation Environment
              </span>
              <h3 style={{ fontSize: '1.25rem' }}>Vedant&apos;s Dev Desk</h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Built for rapid AI prototyping, RAG indexing, Spring Boot APIs, and startup
                operations planning.
              </p>
            </div>

            <div className="desk-hardware-scene" aria-hidden="true">
              <div className="laptop-illustration">
                <div className="laptop-screen">
                  <div>$ python rag_pipeline.py</div>
                  <div style={{ color: '#38BDF8' }}>[chromadb] embeddings ready</div>
                  <div style={{ color: '#34D399' }}>[fastapi] :8000 healthy</div>
                </div>
                <div className="laptop-base" />
              </div>

              <div className="coffee-station">
                <div className="steam-lines">
                  <span className="steam-line" />
                  <span className="steam-line" />
                  <span className="steam-line" />
                </div>
                <div className="coffee-mug" />
              </div>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                flexWrap: 'wrap',
                fontSize: '0.82rem',
                color: 'var(--text-muted)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: '0.4rem' }}>
                <Coffee size={14} aria-hidden="true" /> Portfolio Simulation Mode
              </span>
              <span className="mono">Stack: Python · TS · Java</span>
            </div>
          </div>

          <div className="terminal-window" aria-label="Interactive Portfolio Terminal">
            <div className="terminal-topbar">
              <div className="terminal-dots" aria-hidden="true">
                <span className="terminal-dot" style={{ background: '#EF4444' }} />
                <span className="terminal-dot" style={{ background: '#F59E0B' }} />
                <span className="terminal-dot" style={{ background: '#10B981' }} />
              </div>
              <span
                className="mono"
                style={{
                  fontSize: '0.78rem',
                  color: '#94A3B8',
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                }}
              >
                <Terminal size={14} aria-hidden="true" /> vedant@portfolio:~
              </span>
              <button
                type="button"
                className="terminal-clear-btn mono"
                onClick={() => {
                  runCommand('clear');
                  inputRef.current?.focus();
                }}
                aria-label="Clear terminal output"
              >
                <Eraser size={12} aria-hidden="true" /> Clear
              </button>
            </div>

            <div
              className="terminal-body"
              ref={bodyRef}
              aria-live="polite"
              tabIndex={0}
              aria-label="Terminal output log"
              onClick={() => inputRef.current?.focus()}
            >
              {lines.map((line) => (
                <div key={line.id}>
                  {line.command && (
                    <div className="terminal-entry-cmd">$ {line.command}</div>
                  )}
                  <div className={`terminal-entry-out ${line.isError ? 'is-error' : ''}`}>
                    {line.output}
                  </div>
                </div>
              ))}
            </div>

            <div className="terminal-quick-cmds" aria-label="Quick Terminal Commands">
              {AVAILABLE_COMMANDS.map((cmd) => (
                <button
                  key={cmd}
                  type="button"
                  className="terminal-cmd-pill"
                  onClick={() => {
                    runCommand(cmd);
                    inputRef.current?.focus();
                  }}
                >
                  {cmd}
                </button>
              ))}
            </div>

            <form className="terminal-input-row" onSubmit={handleSubmit}>
              <span style={{ color: '#38BDF8' }} aria-hidden="true">
                $
              </span>
              <label htmlFor="terminal-command-input" className="sr-only">
                Enter terminal command (use Up and Down arrows for history)
              </label>
              <input
                ref={inputRef}
                id="terminal-command-input"
                type="text"
                className="terminal-input"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder='Type "help", "about", "projects"...'
                autoComplete="off"
                spellCheck={false}
              />
              <button type="submit" className="terminal-run-btn mono">
                Run
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
