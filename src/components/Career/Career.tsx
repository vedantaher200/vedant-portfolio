import { BadgeIndianRupee, Briefcase, CheckCircle2, MapPin } from 'lucide-react';

export function Career() {
  return (
    <section id="career" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Career Highlights</span>
          <h2 className="section-title">Industry Offer &amp; Internship Background</h2>
          <p className="section-subtitle">
            Verified career selection alongside hands-on software engineering internship experience.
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

          {/* Card 2: ByteSwap Solutions */}
          <article className="glass-card glass-card-interactive career-card">
            <div className="career-card-head">
              <div>
                <h3 className="career-org-title">ByteSwap Solutions</h3>
                <p className="career-role-sub">Software Engineering Intern</p>
              </div>
              <span className="badge badge-emerald">Completed · 2 Months</span>
            </div>

            <div className="career-meta-list">
              <span className="career-meta-item">
                <Briefcase size={16} aria-hidden="true" /> 2-Month Industry Internship
              </span>
              <span className="career-meta-item">
                <MapPin size={16} aria-hidden="true" /> Pune, Maharashtra
              </span>
            </div>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Completed a 2-month software engineering internship at ByteSwap Solutions in Pune,
              gaining practical industry experience in team-based development workflows.
            </p>

            <div className="pill-list">
              <span className="pill-chip">Industry Internship</span>
              <span className="pill-chip">Software Engineering</span>
              <span className="pill-chip">Pune, India</span>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
