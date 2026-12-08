import { Briefcase, MapPin, Sparkles } from 'lucide-react';
import { EXPERIENCES } from '../../data/experience';
import type { ExperienceItem } from '../../types/portfolio';

function getTrackMeta(track: ExperienceItem['track']) {
  switch (track) {
    case 'offer':
      return {
        label: 'Career Selection / Offer',
        badgeClass: 'badge-cyan',
        icon: Sparkles,
      };
    case 'internship':
      return {
        label: 'Industry Internship',
        badgeClass: 'badge-blue',
        icon: Briefcase,
      };
  }
}

export function Experience() {
  return (
    <section id="experience" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Experience &amp; Roles</span>
          <h2 className="section-title">Industry Offer &amp; Internship Experience</h2>
          <p className="section-subtitle">
            Verified career selection and practical software engineering internship record.
          </p>
        </div>

        <div className="experience-list">
          {EXPERIENCES.map((exp) => {
            const meta = getTrackMeta(exp.track);
            const Icon = meta.icon;

            return (
              <article
                key={exp.id}
                className={`glass-card experience-card track-${exp.track}`}
              >
                <div className="experience-top">
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: '0.5rem',
                        marginBottom: '0.45rem',
                        flexWrap: 'wrap',
                      }}
                    >
                      <span className={`badge ${meta.badgeClass}`}>
                        <Icon size={13} aria-hidden="true" />
                        {meta.label}
                      </span>
                      <span className="badge">{exp.statusBadge}</span>
                    </div>

                    <h3 style={{ fontSize: '1.3rem' }}>
                      {exp.role} —{' '}
                      <span style={{ color: 'var(--electric-blue)' }}>{exp.organization}</span>
                    </h3>
                  </div>

                  <div className="experience-right-meta">
                    <span className="mono" style={{ fontSize: '0.88rem', fontWeight: 600 }}>
                      {exp.durationOrPackage}
                    </span>
                    <span
                      style={{
                        display: 'block',
                        fontSize: '0.8rem',
                        color: 'var(--text-muted)',
                      }}
                    >
                      {exp.period}
                    </span>
                  </div>
                </div>

                <div className="career-meta-list">
                  <span className="career-meta-item">
                    <MapPin size={15} aria-hidden="true" /> {exp.location}
                  </span>
                </div>

                <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
                  {exp.description}
                </p>

                <ul className="bullet-list">
                  {exp.highlights.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
