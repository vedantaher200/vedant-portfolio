import { useState } from 'react';
import { Calendar, Compass } from 'lucide-react';
import { JOURNEY_MILESTONES } from '../../data/experience';
import type { JourneyPhase } from '../../types/portfolio';

type PhaseFilter = 'All' | JourneyPhase;

const PHASE_FILTERS: PhaseFilter[] = ['All', 'Learn', 'Build', 'Lead'];

function getPhaseBadgeClass(phase: JourneyPhase): string {
  switch (phase) {
    case 'Learn':
      return 'badge-blue';
    case 'Build':
      return 'badge-cyan';
    case 'Lead':
      return 'badge-emerald';
  }
}

export function Journey() {
  const [phaseFilter, setPhaseFilter] = useState<PhaseFilter>('All');
  const visibleMilestones =
    phaseFilter === 'All'
      ? JOURNEY_MILESTONES
      : JOURNEY_MILESTONES.filter((m) => m.phase === phaseFilter);

  const [selectedId, setSelectedId] = useState<string>(JOURNEY_MILESTONES[0]!.id);
  const activeMilestone =
    visibleMilestones.find((m) => m.id === selectedId) ?? visibleMilestones[0]!;

  return (
    <section id="journey" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <Compass size={13} aria-hidden="true" /> Build → Learn → Lead
          </span>
          <h2 className="section-title">Academic, Engineering &amp; Leadership Journey</h2>
          <p className="section-subtitle">
            Filter by phase or select any milestone connecting Sanjivani University, ByteSwap
            Solutions, independent builds, Founder &amp; CFO leadership at AVRMitra, and Shortfundly selection.
          </p>
        </div>

        <div className="filter-bar" role="tablist" aria-label="Journey Phases">
          {PHASE_FILTERS.map((phase) => (
            <button
              key={phase}
              type="button"
              role="tab"
              aria-selected={phaseFilter === phase}
              className={`filter-tab ${phaseFilter === phase ? 'is-active' : ''}`}
              onClick={() => {
                setPhaseFilter(phase);
                const firstInPhase =
                  phase === 'All'
                    ? JOURNEY_MILESTONES[0]
                    : JOURNEY_MILESTONES.find((m) => m.phase === phase);
                if (firstInPhase) setSelectedId(firstInPhase.id);
              }}
            >
              {phase === 'All' ? 'All Phases' : phase}
            </button>
          ))}
        </div>

        <div className="journey-container">
          <div className="journey-timeline-list" role="tablist" aria-label="Career Journey Milestones">
            {visibleMilestones.map((milestone) => {
              const isActive = milestone.id === activeMilestone.id;
              return (
                <button
                  key={milestone.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={`journey-step-btn ${isActive ? 'is-active' : ''}`}
                  onClick={() => setSelectedId(milestone.id)}
                >
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      gap: '0.5rem',
                      flexWrap: 'wrap',
                      marginBottom: '0.3rem',
                    }}
                  >
                    <div style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
                      <span className={`badge ${getPhaseBadgeClass(milestone.phase)}`}>
                        {milestone.phase}
                      </span>
                      <span className="badge">{milestone.category}</span>
                    </div>
                    <span className="mono" style={{ fontSize: '0.76rem', color: 'var(--text-muted)' }}>
                      {milestone.dateLabel}
                    </span>
                  </div>
                  <strong style={{ display: 'block', fontSize: '1.02rem' }}>{milestone.title}</strong>
                  <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    {milestone.subtitle}
                  </span>
                </button>
              );
            })}
          </div>

          <article className="glass-card journey-detail-card" aria-live="polite">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: '0.5rem',
              }}
            >
              <div style={{ display: 'flex', gap: '0.45rem', flexWrap: 'wrap' }}>
                <span className={`badge ${getPhaseBadgeClass(activeMilestone.phase)}`}>
                  Phase: {activeMilestone.phase}
                </span>
                <span className="badge badge-blue">{activeMilestone.category}</span>
              </div>
              <span
                className="career-meta-item mono"
                style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}
              >
                <Calendar size={14} aria-hidden="true" /> {activeMilestone.dateLabel}
              </span>
            </div>

            <div>
              <h3 style={{ fontSize: '1.45rem', marginBottom: '0.3rem' }}>
                {activeMilestone.title}
              </h3>
              <p style={{ color: 'var(--electric-blue)', fontWeight: 600 }}>
                {activeMilestone.subtitle}
              </p>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.96rem' }}>
              {activeMilestone.description}
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}
