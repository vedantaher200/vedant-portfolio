import { Calendar, GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION } from '../../data/education';

export function Education() {
  return (
    <section id="education" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Education</span>
          <h2 className="section-title">Academic Foundation in Computer Science</h2>
          <p className="section-subtitle">
            Undergraduate engineering education focused on software architecture, databases, and
            applied artificial intelligence.
          </p>
        </div>

        <div className="education-layout">
          <article className="glass-card education-main-card">
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
              <div className="info-mini-icon" aria-hidden="true">
                <GraduationCap size={20} />
              </div>
              <div>
                <span className="badge badge-blue">Expected Graduation: {EDUCATION.expectedGraduation}</span>
              </div>
            </div>

            <div>
              <h3 style={{ fontSize: 'clamp(1.3rem, 2.2vw, 1.65rem)', marginBottom: '0.35rem' }}>
                {EDUCATION.degree} — {EDUCATION.field}
              </h3>
              <p style={{ fontSize: '1.05rem', fontWeight: 600, color: 'var(--electric-blue)' }}>
                {EDUCATION.institution}
              </p>
            </div>

            <div className="career-meta-list">
              <span className="career-meta-item">
                <MapPin size={16} aria-hidden="true" /> {EDUCATION.location}
              </span>
              <span className="career-meta-item">
                <Calendar size={16} aria-hidden="true" /> Expected Graduation: {EDUCATION.expectedGraduation}
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Building core engineering proficiency across algorithms, database management systems,
              backend API design, and applied machine learning / generative AI projects.
            </p>
          </article>

          <div className="cgpa-grid" aria-label="Academic CGPA Summary">
            {EDUCATION.cgpaMetrics.map((metric) => (
              <article key={metric.label} className="glass-card glass-card-interactive cgpa-card">
                <div>
                  <h4 style={{ fontSize: '1.02rem' }}>{metric.label}</h4>
                  <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                    {metric.sublabel}
                  </p>
                </div>
                <div style={{ textAlign: 'right' }}>
                  <span className="cgpa-score">{metric.value}</span>
                  <span
                    className="mono"
                    style={{ display: 'block', fontSize: '0.72rem', color: 'var(--text-muted)' }}
                  >
                    CGPA
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
