import { useState } from 'react';
import { ArrowUpRight, Code2, GitBranch, Layers, TerminalSquare } from 'lucide-react';
import { SKILL_CATEGORIES, SKILLS } from '../../data/skills';
import type { SkillItem } from '../../types/portfolio';

interface SkillsProps {
  onSelectProjectByTitle?: (projectTitle: string) => void;
}

export function Skills({ onSelectProjectByTitle }: SkillsProps) {
  const [selectedSkill, setSelectedSkill] = useState<SkillItem>(SKILLS[0]!);

  function selectSkillByName(skillName: string) {
    const found = SKILLS.find((s) => s.name.toLowerCase() === skillName.toLowerCase());
    if (found) {
      setSelectedSkill(found);
    }
  }

  return (
    <section id="skills" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Interactive Skills-to-Projects Explorer</span>
          <h2 className="section-title">Technology Stack &amp; Practical Application</h2>
          <p className="section-subtitle">
            Select any technology to inspect what it is used for, real project context, related
            technologies, and jump directly to matching project case studies.
          </p>
        </div>

        <div className="skills-explorer">
          <div className="skills-categories">
            {SKILL_CATEGORIES.map((category) => {
              const items = SKILLS.filter((s) => s.category === category);
              return (
                <div key={category} className="glass-card skill-group-card">
                  <h3 className="skill-group-title">{category}</h3>
                  <div className="skill-chips-wrap">
                    {items.map((skill) => {
                      const isSelected = selectedSkill.id === skill.id;
                      return (
                        <button
                          key={skill.id}
                          type="button"
                          className={`skill-chip-btn ${isSelected ? 'is-selected' : ''}`}
                          onClick={() => setSelectedSkill(skill)}
                          aria-pressed={isSelected}
                        >
                          {skill.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })}
          </div>

          <aside className="glass-card skill-inspector" aria-live="polite">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
              }}
            >
              <span className="badge badge-cyan">{selectedSkill.category}</span>
              <TerminalSquare size={18} style={{ color: 'var(--electric-blue)' }} aria-hidden="true" />
            </div>

            <div>
              <h3 style={{ fontSize: '1.55rem', marginBottom: '0.45rem' }}>{selectedSkill.name}</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                {selectedSkill.description}
              </p>
            </div>

            <div className="skill-usage-box">
              <div className="skill-subhead">
                <Code2 size={15} aria-hidden="true" />
                <span>Actual Usage Context</span>
              </div>
              <p style={{ fontSize: '0.91rem', color: 'var(--text-secondary)' }}>
                {selectedSkill.usage}
              </p>
            </div>

            <div>
              <div className="skill-subhead">
                <Layers size={15} aria-hidden="true" />
                <span>Verified Projects</span>
              </div>
              {selectedSkill.relevantProjects.length > 0 ? (
                <div className="pill-list">
                  {selectedSkill.relevantProjects.map((projectTitle) =>
                    onSelectProjectByTitle ? (
                      <button
                        key={projectTitle}
                        type="button"
                        className="pill-chip pill-chip-interactive"
                        onClick={() => onSelectProjectByTitle(projectTitle)}
                      >
                        {projectTitle}
                        <ArrowUpRight size={13} aria-hidden="true" />
                      </button>
                    ) : (
                      <span key={projectTitle} className="pill-chip">
                        {projectTitle}
                      </span>
                    ),
                  )}
                </div>
              ) : (
                <p style={{ fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                  Applied primarily in core computer science and algorithmic coursework.
                </p>
              )}
            </div>

            <div>
              <div className="skill-subhead">
                <GitBranch size={15} aria-hidden="true" />
                <span>Related Skills</span>
              </div>
              <div className="pill-list">
                {selectedSkill.relatedSkills.map((relName) => (
                  <button
                    key={relName}
                    type="button"
                    className="pill-chip pill-chip-interactive"
                    onClick={() => selectSkillByName(relName)}
                  >
                    {relName}
                  </button>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
