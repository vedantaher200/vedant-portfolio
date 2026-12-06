import { Building, ExternalLink, Landmark, Rocket, Users } from 'lucide-react';
import { PROFILE } from '../../data/profile';

export function Leadership() {
  const { avrmitraOrg } = PROFILE;
  const { launchedProduct } = avrmitraOrg;

  return (
    <section id="leadership" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Leadership &amp; Entrepreneurship</span>
          <h2 className="section-title">{avrmitraOrg.designation}</h2>
          <p className="section-subtitle">
            Building and leading my technology venture {avrmitraOrg.name} alongside launching our live
            product {launchedProduct.name} ({launchedProduct.website.replace('https://www.', '').replace('/', '')}).
          </p>
        </div>

        <div className="glass-card leadership-banner">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span className="badge badge-blue">
                <Landmark size={13} aria-hidden="true" /> Founder &amp; CFO
              </span>
              <span className="badge badge-emerald">
                <Building size={13} aria-hidden="true" /> {avrmitraOrg.type}
              </span>
            </div>

            <h3 style={{ fontSize: '1.5rem' }}>
              Company Profile: {avrmitraOrg.name}
            </h3>

            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {avrmitraOrg.name} is my technology company building software products, including{' '}
              <strong>{launchedProduct.name}</strong>. As{' '}
              <strong>{avrmitraOrg.designation}</strong> alongside CEO {avrmitraOrg.ceo}, I serve
              in the company&apos;s executive leadership behind the launch of {launchedProduct.name}.
            </p>

            <div className="pill-list" aria-label="CFO Focus Areas">
              {avrmitraOrg.responsibilities.map((resp) => (
                <span key={resp} className="pill-chip">
                  {resp}
                </span>
              ))}
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.75rem', alignItems: 'center' }}>
              <a
                href={launchedProduct.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-primary btn-sm"
              >
                Explore AJETAS
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href={PROFILE.avrmitraCfoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                AVRMitra CFO Profile
                <ExternalLink size={14} aria-hidden="true" />
              </a>
              <a
                href={avrmitraOrg.website}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-secondary btn-sm"
              >
                AVRMitra Website
                <ExternalLink size={14} aria-hidden="true" />
              </a>
            </div>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.9rem' }}>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                fontSize: '0.86rem',
                color: 'var(--electric-blue)',
                fontWeight: 600,
              }}
              className="mono"
            >
              <Users size={16} aria-hidden="true" />
              <span>EXECUTIVE LEADERSHIP &amp; LAUNCHED PRODUCT</span>
            </div>

            <div className="leadership-org-pair">
              <article className="leader-person-card is-self">
                <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>
                  Founder &amp; CFO
                </span>
                <h4 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>{avrmitraOrg.cfo}</h4>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  {avrmitraOrg.designation}
                </p>
              </article>

              <article className="leader-person-card">
                <span className="badge" style={{ marginBottom: '0.5rem' }}>
                  CEO
                </span>
                <h4 style={{ fontSize: '1.08rem', marginBottom: '0.25rem' }}>{avrmitraOrg.ceo}</h4>
                <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)' }}>
                  Chief Executive Officer · {avrmitraOrg.name}
                </p>
              </article>
            </div>

            <article className="leadership-product-card">
              <div className="leadership-product-head">
                <span className="badge badge-cyan">
                  <Rocket size={12} aria-hidden="true" /> {launchedProduct.relationship}
                </span>
                <span className="badge badge-emerald">{launchedProduct.status}</span>
              </div>

              <div className="leadership-product-body">
                <div>
                  <h4 style={{ fontSize: '1.14rem', marginBottom: '0.2rem' }}>
                    {launchedProduct.name}
                  </h4>
                  <p style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
                    Official launched product of {avrmitraOrg.name}, delivered with my executive
                    leadership as {avrmitraOrg.designation}.
                  </p>
                </div>

                <a
                  href={launchedProduct.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-ghost btn-sm"
                  style={{ alignSelf: 'flex-start' }}
                >
                  ajetas.com
                  <ExternalLink size={13} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </div>
      </div>
    </section>
  );
}
