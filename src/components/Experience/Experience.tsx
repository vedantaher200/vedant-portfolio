import { Briefcase, ExternalLink, Landmark, MapPin, Rocket, Sparkles } from 'lucide-react';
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
    case 'leadership':
      return {
        label: 'Startup Executive Leadership',
        badgeClass: 'badge-emerald',
        icon: Landmark,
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
          <h2 className="section-title">Industry Offer, Internship &amp; Company Leadership</h2>
          <p className="section-subtitle">
            Structured across career selection, practical internship experience, and executive
            leadership as Founder &amp; CFO at AVRMitra.
          </p>
        </div>

        <div className="experience-list">
          {EXPERIENCES.map((exp) => {
            const meta = getTrackMeta(exp.track);
            const Icon = meta.icon;
            const includesOrg = exp.role.includes(exp.organization);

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
                      {exp.productStatus && (
                        <span className="badge badge-emerald">
                          <Rocket size={12} aria-hidden="true" />
                          {exp.productStatus}
                        </span>
                      )}
                    </div>

                    <h3 style={{ fontSize: '1.3rem' }}>
                      {includesOrg ? (
                        <>
                          {exp.role.replace(exp.organization, '')}
                          <span style={{ color: 'var(--electric-blue)' }}>{exp.organization}</span>
                        </>
                      ) : (
                        <>
                          {exp.role} —{' '}
                          <span style={{ color: 'var(--electric-blue)' }}>{exp.organization}</span>
                        </>
                      )}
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

                {(exp.productUrl || exp.profileUrl || exp.websiteUrl) && (
                  <div className="experience-actions">
                    {exp.profileUrl && (
                      <a
                        href={exp.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-primary btn-sm"
                        aria-label="AVRMitra CFO Profile (opens in a new tab)"
                      >
                        {exp.profileLabel ?? 'AVRMitra CFO Profile'}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                    {exp.productUrl && (
                      <a
                        href={exp.productUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        {exp.productLabel ?? 'Explore Product'}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                    {exp.websiteUrl && (
                      <a
                        href={exp.websiteUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn btn-secondary btn-sm"
                      >
                        {exp.websiteLabel ?? exp.websiteUrl.replace('https://', '').replace('/', '')}
                        <ExternalLink size={14} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
