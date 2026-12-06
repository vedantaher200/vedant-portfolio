import { BadgeIndianRupee, Building2, CheckCircle2, ExternalLink, MapPin } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Career() {
  const { avrmitraOrg } = PROFILE;

  return (
    <section id="career" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Career Highlights</span>
          <h2 className="section-title">AI Engineering Selection &amp; Startup Leadership</h2>
          <p className="section-subtitle">
            Clear distinction between industry AI engineering selection and ongoing technology
            startup leadership.
          </p>
        </div>

        <div className="career-cards-grid">
          {/* Card 1: Shortfundly */}
          <article className="glass-card glass-card-interactive career-card">
            <div className="career-card-head">
              <div>
                <h3 className="career-org-title">Shortfundly</h3>
                <p className="career-role-sub">Incoming AI Engineer</p>
              </div>
              <span className="badge badge-cyan">Offer Received · Pre-Joining</span>
            </div>

            <div className="career-meta-list">
              <span className="career-meta-item">
                <BadgeIndianRupee size={16} aria-hidden="true" /> Package: ₹4.5 LPA
              </span>
              <span className="career-meta-item">
                <MapPin size={16} aria-hidden="true" /> Chennai, Tamil Nadu
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Incoming AI Engineer at Shortfundly in Chennai, aligning with my focus on
              Generative AI, Natural Language Processing, and applied machine learning product
              development.
            </p>

            <div className="pill-list">
              <span className="pill-chip">Offer Received</span>
              <span className="pill-chip">Pre-Joining Status</span>
              <span className="pill-chip">AI Engineering Track</span>
            </div>

            <div className="career-status-note">
              <CheckCircle2 size={14} aria-hidden="true" />
              <span>Selection / Offer Received — joining not yet completed.</span>
            </div>
          </article>

          {/* Card 2: AVRMitra */}
          <article className="glass-card glass-card-interactive career-card">
            <div className="career-card-head">
              <div>
                <h3 className="career-org-title">Company: {avrmitraOrg.name}</h3>
                <p className="career-role-sub">Role: Founder &amp; Chief Financial Officer (CFO)</p>
              </div>
              <span className="badge badge-emerald">{avrmitraOrg.type}</span>
            </div>

            <div className="career-meta-list">
              <span className="career-meta-item">
                <Building2 size={16} aria-hidden="true" /> Executive Leadership
              </span>
              <a
                href={PROFILE.avrmitraCfoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="career-meta-item"
                aria-label="AVRMitra CFO Profile (opens in a new tab)"
                style={{ color: 'var(--electric-blue)' }}
              >
                <ExternalLink size={15} aria-hidden="true" /> AVRMitra CFO Profile ({PROFILE.avrmitraCfoUrl})
              </a>
              <a
                href={avrmitraOrg.website}
                target="_blank"
                rel="noopener noreferrer"
                className="career-meta-item"
                style={{ color: 'var(--electric-blue)' }}
              >
                <ExternalLink size={15} aria-hidden="true" /> avrmitra.com
              </a>
              <a
                href={avrmitraOrg.launchedProduct.website}
                target="_blank"
                rel="noopener noreferrer"
                className="career-meta-item"
                style={{ color: 'var(--electric-blue)' }}
              >
                <ExternalLink size={15} aria-hidden="true" /> ajetas.com ({avrmitraOrg.launchedProduct.name} Live)
              </a>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Serving as {avrmitraOrg.designation}, part of the executive leadership behind{' '}
              {avrmitraOrg.name} and its successfully launched live product{' '}
              {avrmitraOrg.launchedProduct.name} alongside CEO {avrmitraOrg.ceo}.
            </p>

            <div className="pill-list">
              {avrmitraOrg.responsibilities.map((item) => (
                <span key={item} className="pill-chip">
                  {item}
                </span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
