import { useEffect, useRef } from 'react';
import { Briefcase, Download, Eye, FileText, GraduationCap, Landmark, X } from 'lucide-react';
import { EDUCATION } from '../../data/education';
import { PROFILE } from '../../data/profile';

interface ResumeProps {
  pdfAvailable: boolean;
  previewOpen: boolean;
  onOpenPreview: () => void;
  onClosePreview: () => void;
}

export function Resume({
  pdfAvailable,
  previewOpen,
  onOpenPreview,
  onClosePreview,
}: ResumeProps) {
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!previewOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const timer = window.setTimeout(() => {
      closeBtnRef.current?.focus();
    }, 20);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClosePreview();
    }
    document.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [previewOpen, onClosePreview]);

  return (
    <section id="resume" className="section">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">
            <FileText size={13} aria-hidden="true" /> Curriculum Vitae
          </span>
          <h2 className="section-title">Resume &amp; Executive Profile Summary</h2>
          <p className="section-subtitle">
            Structured summary of education, AI engineering selection, internship background, and
            AVRMitra executive leadership.
          </p>
        </div>

        <div className="glass-card resume-card">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.95rem' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
              <span className={`badge ${pdfAvailable ? 'badge-emerald' : 'badge-blue'}`}>
                {pdfAvailable ? 'PDF Resume Available' : 'Verified Profile CV'}
              </span>
              <span className="badge">Updated Record</span>
            </div>

            <h3 style={{ fontSize: '1.42rem' }}>{PROFILE.fullName}</h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.95rem' }}>
              {EDUCATION.degree} in {EDUCATION.field} at {EDUCATION.institution} (Expected{' '}
              {EDUCATION.expectedGraduation}), incoming AI Engineer at Shortfundly (₹4.5 LPA,
              Chennai — Offer Received), ByteSwap Solutions 2-month intern (Pune), and Founder
              &amp; CFO at AVRMitra.
            </p>

            <div className="resume-actions">
              <button type="button" className="btn btn-primary" onClick={onOpenPreview}>
                <Eye size={16} aria-hidden="true" />
                Preview Profile CV
              </button>

              {pdfAvailable && (
                <a
                  href={PROFILE.resumePdfPath}
                  download="Vedant_Ramdas_Aher_Resume.pdf"
                  className="btn btn-secondary"
                >
                  <Download size={16} aria-hidden="true" />
                  Download Resume (PDF)
                </a>
              )}
            </div>
          </div>

          <div className="resume-summary-snapshot" aria-label="CV Snapshot">
            <div className="resume-snap-row">
              <GraduationCap size={16} style={{ color: 'var(--electric-blue)', flexShrink: 0 }} aria-hidden="true" />
              <div>
                <strong>{EDUCATION.institution}</strong>
                <span>Overall CGPA {EDUCATION.overallCgpa} · Class of {EDUCATION.expectedGraduation}</span>
              </div>
            </div>
            <div className="resume-snap-row">
              <Briefcase size={16} style={{ color: 'var(--accent-cyan)', flexShrink: 0 }} aria-hidden="true" />
              <div>
                <strong>Shortfundly — Incoming AI Engineer</strong>
                <span>Offer Received · Pre-Joining · ₹4.5 LPA · Chennai</span>
              </div>
            </div>
            <div className="resume-snap-row">
              <Landmark size={16} style={{ color: 'var(--emerald-accent)', flexShrink: 0 }} aria-hidden="true" />
              <div>
                <strong>{PROFILE.avrmitraOrg.designation}</strong>
                <span>ajetas.com (Launched Product) · avrmitra.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {previewOpen && (
        <div
          className="modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          onClick={onClosePreview}
        >
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <div>
                <h3 id="resume-modal-title" style={{ fontSize: '1.45rem' }}>
                  Curriculum Vitae — {PROFILE.fullName}
                </h3>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.88rem' }}>
                  {pdfAvailable ? 'PDF Document Preview' : 'Verified Profile Summary'}
                </p>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                className="icon-btn"
                onClick={onClosePreview}
                aria-label="Close resume preview"
              >
                <X size={18} />
              </button>
            </div>

            {pdfAvailable ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <iframe
                  title="Vedant Ramdas Aher Resume PDF"
                  src={PROFILE.resumePdfPath}
                  style={{
                    width: '100%',
                    height: '520px',
                    border: '1px solid var(--border-subtle)',
                    borderRadius: 'var(--radius-md)',
                  }}
                />
                <div>
                  <a
                    href={PROFILE.resumePdfPath}
                    download="Vedant_Ramdas_Aher_Resume.pdf"
                    className="btn btn-primary btn-sm"
                  >
                    <Download size={15} aria-hidden="true" />
                    Download Resume (PDF)
                  </a>
                </div>
              </div>
            ) : (
              <div className="case-study-section-stack" style={{ color: 'var(--text-secondary)' }}>
                <div className="case-study-box">
                  <h4>Identity &amp; Profiles</h4>
                  <p>
                    {PROFILE.fullName} — {PROFILE.headline}
                  </p>
                  <p className="mono" style={{ fontSize: '0.84rem', marginTop: '0.35rem' }}>
                    GitHub: {PROFILE.githubUrl} · Organization: {PROFILE.avrmitraUrl}
                  </p>
                </div>
                <div className="case-study-box">
                  <h4>Education</h4>
                  <p>
                    {EDUCATION.degree} in {EDUCATION.field}, {EDUCATION.institution},{' '}
                    {EDUCATION.location} (Expected {EDUCATION.expectedGraduation}) · Overall CGPA:{' '}
                    {EDUCATION.overallCgpa} (2nd Year: 7.14, 3rd Year: 7.00)
                  </p>
                </div>
                <div className="case-study-box">
                  <h4>Experience &amp; Leadership</h4>
                  <ul className="bullet-list">
                    <li>Shortfundly — AI Engineer (Selected / Offer Received · ₹4.5 LPA · Chennai)</li>
                    <li>ByteSwap Solutions — 2-Month Internship (Pune, Maharashtra)</li>
                    <li>AVRMitra — Founder &amp; CFO at AVRMitra (Product: AJETAS · ajetas.com · avrmitra.com)</li>
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
