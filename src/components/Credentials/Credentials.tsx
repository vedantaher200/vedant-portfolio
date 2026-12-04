import { useEffect, useState } from 'react';
import { Award, BadgeCheck, Eye, X } from 'lucide-react';
import { ACHIEVEMENTS, CERTIFICATIONS } from '../../data/achievements';
import type { CredentialItem } from '../../types/portfolio';

export function Credentials() {
  const [selectedCredential, setSelectedCredential] = useState<CredentialItem | null>(null);

  useEffect(() => {
    if (!selectedCredential) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') setSelectedCredential(null);
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [selectedCredential]);

  function renderCards(items: CredentialItem[]) {
    return (
      <div className="credentials-grid">
        {items.map((item) => (
          <article key={item.id} className="glass-card glass-card-interactive credential-card">
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: '0.5rem',
                flexWrap: 'wrap',
              }}
            >
              <span className="badge badge-blue">{item.category}</span>
              <span className="badge badge-emerald">Verified</span>
            </div>

            <div>
              <h3 style={{ fontSize: '1.12rem', marginBottom: '0.3rem' }}>{item.title}</h3>
              <p style={{ fontSize: '0.86rem', color: 'var(--electric-blue)', fontWeight: 500 }}>
                {item.issuer} · <span className="mono">{item.dateLabel}</span>
              </p>
            </div>

            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', flex: 1 }}>
              {item.summary}
            </p>

            {item.documentUrl && (
              <div style={{ paddingTop: '0.45rem' }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => setSelectedCredential(item)}
                >
                  <Eye size={14} aria-hidden="true" />
                  View Document
                </button>
              </div>
            )}
          </article>
        ))}
      </div>
    );
  }

  return (
    <>
      <section id="achievements" className="section">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <Award size={13} aria-hidden="true" /> Verified Milestones
            </span>
            <h2 className="section-title">Career &amp; Leadership Recognition</h2>
            <p className="section-subtitle">
              Verified professional selections and startup executive milestones.
            </p>
          </div>

          {renderCards(ACHIEVEMENTS)}
        </div>
      </section>

      <section id="certifications" className="section section-alt">
        <div className="container">
          <div className="section-header">
            <span className="section-eyebrow">
              <BadgeCheck size={13} aria-hidden="true" /> Credentials &amp; Internship
            </span>
            <h2 className="section-title">Verified Internship &amp; Technical Credentials</h2>
            <p className="section-subtitle">
              Documented industry internship record from ByteSwap Solutions in Pune, Maharashtra.
            </p>
          </div>

          {renderCards(CERTIFICATIONS)}
        </div>
      </section>

      {selectedCredential && selectedCredential.documentUrl && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="credential-modal-title"
          onClick={() => setSelectedCredential(null)}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <span className="badge badge-blue" style={{ marginBottom: '0.5rem' }}>
                  {selectedCredential.category}
                </span>
                <h3 id="credential-modal-title" style={{ fontSize: '1.45rem' }}>
                  {selectedCredential.title}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginTop: '0.2rem' }}>
                  {selectedCredential.issuer} · {selectedCredential.dateLabel}
                </p>
              </div>
              <button
                type="button"
                className="icon-btn"
                onClick={() => setSelectedCredential(null)}
                aria-label="Close certificate viewer"
              >
                <X size={18} />
              </button>
            </div>

            <iframe
              title={selectedCredential.title}
              src={selectedCredential.documentUrl}
              style={{
                width: '100%',
                height: '440px',
                border: '1px solid var(--border-subtle)',
                borderRadius: 'var(--radius-md)',
              }}
            />
          </div>
        </div>
      )}
    </>
  );
}
