import { ArrowUpRight, Cpu, Layers, Landmark, Workflow } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function DualIdentity() {
  return (
    <section id="identity" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Signature Identity</span>
          <h2 className="section-title">Engineering × AI × Startup Leadership</h2>
          <p className="section-subtitle">
            Building intelligent software products from first principles while steering financial
            and operational clarity inside a technology startup.
          </p>
        </div>

        <div className="dual-identity-grid">
          <article className="glass-card dual-pillar-card pillar-engineering">
            <div className="dual-pillar-head">
              <div className="info-mini-icon" aria-hidden="true">
                <Cpu size={20} />
              </div>
              <span className="badge badge-blue">Dimension 01 · Engineering</span>
            </div>

            <h3 style={{ fontSize: '1.42rem' }}>AI Systems &amp; Full-Stack Architecture</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Focused on turning Generative AI, Retrieval-Augmented Generation, and NLP into
              usable software products backed by structured REST APIs and relational databases.
            </p>

            <ul className="bullet-list">
              <li>Selected as AI Engineer at Shortfundly (₹4.5 LPA · Offer Received)</li>
              <li>Built RAG, NLP scoring, and full-stack platforms across Python, Java, and TypeScript</li>
              <li>2-month industry software internship at ByteSwap Solutions, Pune</li>
            </ul>

            <div className="dual-pillar-footer">
              <a href="#projects" className="btn btn-secondary btn-sm">
                Inspect Case Studies <ArrowUpRight size={14} />
              </a>
            </div>
          </article>

          <article className="glass-card dual-pillar-card pillar-business">
            <div className="dual-pillar-head">
              <div className="info-mini-icon" aria-hidden="true">
                <Landmark size={20} />
              </div>
              <span className="badge badge-emerald">Dimension 02 · Leadership</span>
            </div>

            <h3 style={{ fontSize: '1.42rem' }}>{PROFILE.avrmitraOrg.designation}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              Founder &amp; CFO at {PROFILE.avrmitraOrg.name}, part of the leadership behind the
              company and its launched product {PROFILE.avrmitraOrg.launchedProduct.name}, aligning
              financial planning, budgeting, and operational discipline.
            </p>

            <div className="pill-list">
              {PROFILE.avrmitraOrg.responsibilities.map((item) => (
                <span key={item} className="pill-chip">
                  {item}
                </span>
              ))}
            </div>

            <div className="dual-pillar-footer">
              <a
                href={PROFILE.avrmitraUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                Visit AVRMitra <ArrowUpRight size={14} />
              </a>
            </div>
          </article>
        </div>

        <article className="glass-card dual-synthesis-bar">
          <div className="dual-synthesis-icon" aria-hidden="true">
            <Workflow size={20} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>
              Why Engineering + Finance Work Together
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Engineering teaches architectural decomposition, constraint modeling, and measurable
              trade-offs — the same discipline required when allocating startup resources, evaluating
              infrastructure choices, and planning sustainable execution at AVRMitra.
            </p>
          </div>
          <a href="#journey" className="btn btn-ghost btn-sm" style={{ flexShrink: 0 }}>
            <Layers size={14} /> View Journey
          </a>
        </article>
      </div>
    </section>
  );
}
