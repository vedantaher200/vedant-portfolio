import { motion } from 'framer-motion';
import {
  ArrowRight,
  Briefcase,
  Command,
  Download,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../../data/profile';

interface HeroProps {
  pdfAvailable: boolean;
  onOpenCommandPalette: () => void;
}

export function Hero({ pdfAvailable, onOpenCommandPalette }: HeroProps) {
  return (
    <section id="home" className="hero-section">
      <div className="hero-bg-grid" aria-hidden="true" />
      <div className="hero-glow-orb hero-glow-orb-1" aria-hidden="true" />

      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <div className="hero-top-row">
            <div className="hero-status-pill">
              <span className="pulse-dot" aria-hidden="true" />
              <span>{PROFILE.heroBrandTitle}</span>
            </div>
            <button
              type="button"
              className="hero-palette-chip mono"
              onClick={onOpenCommandPalette}
              aria-label="Open Command Palette"
            >
              <Command size={12} aria-hidden="true" /> Ctrl + K
            </button>
          </div>

          <h1 className="hero-title">
            {PROFILE.heroGreeting}{' '}
            <span className="text-gradient">Building Practical AI &amp; Software Systems.</span>
          </h1>

          <p className="hero-subtitle">{PROFILE.heroSubtitle}</p>

          <p className="hero-intro">{PROFILE.heroIntro}</p>

          <div className="hero-highlights">
            <article className="hero-highlight-card">
              <div className="hero-highlight-top">
                <span className="hero-highlight-title">Incoming AI Engineer – Shortfundly</span>
                <span className="badge badge-cyan">Offer Received</span>
              </div>
              <div className="hero-highlight-meta">
                <span>₹4.5 LPA</span>
                <span className="career-meta-item">
                  <MapPin size={14} aria-hidden="true" /> Chennai, India
                </span>
              </div>
            </article>

            <article className="hero-highlight-card">
              <div className="hero-highlight-top">
                <span className="hero-highlight-title">B.Tech CSE – Sanjivani University</span>
                <span className="badge badge-emerald">Expected 2027</span>
              </div>
              <div className="hero-highlight-meta">
                <span className="career-meta-item">
                  <GraduationCap size={14} aria-hidden="true" /> CGPA: 7.00
                </span>
                <span className="career-meta-item">
                  <MapPin size={14} aria-hidden="true" /> Kopargaon, India
                </span>
              </div>
            </article>
          </div>

          <div className="hero-cta-group">
            <a href="#projects" className="btn btn-primary">
              Explore Case Studies
              <ArrowRight size={17} aria-hidden="true" />
            </a>
            <a href="#contact" className="btn btn-secondary">
              <Mail size={17} aria-hidden="true" />
              Let&apos;s Connect
            </a>
            {pdfAvailable ? (
              <a
                href={PROFILE.resumePdfPath}
                download="Vedant_Ramdas_Aher_Resume.pdf"
                className="btn btn-ghost"
              >
                <Download size={17} aria-hidden="true" />
                Download Resume
              </a>
            ) : (
              <a href="#resume" className="btn btn-ghost">
                <FileText size={17} aria-hidden="true" />
                View CV Summary
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          className="hero-visual-panel"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08 }}
        >
          <div className="profile-frame">
            <div className={`profile-identity-card ${PROFILE.profilePhotoUrl ? 'has-photo' : ''}`}>
              {PROFILE.profilePhotoUrl ? (
                <figure style={{ margin: 0, width: '100%', height: '100%' }}>
                  <img
                    src={PROFILE.profilePhotoUrl}
                    alt="Vedant Ramdas Aher – Professional Portrait"
                    title="Vedant Ramdas Aher – Professional Portrait"
                    width={1024}
                    height={1536}
                    className="profile-photo-img"
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                  />
                </figure>
              ) : (
                <>
                  <div className="identity-visual-grid" aria-hidden="true" />
                  <div className="profile-monogram-ring" aria-hidden="true">
                    VRA
                  </div>
                  <div className="identity-meta-block">
                    <strong className="identity-name">{PROFILE.fullName}</strong>
                    <span className="identity-role-line">
                      B.Tech CSE Student · Incoming AI Engineer
                    </span>
                    <span className="identity-university-line">
                      <GraduationCap size={14} aria-hidden="true" /> Sanjivani University · B.Tech
                      CSE (2027)
                    </span>
                  </div>
                  <div className="identity-focus-pills" aria-label="Core Areas">
                    <span className="badge badge-blue">Generative AI &amp; RAG</span>
                    <span className="badge badge-cyan">Full-Stack</span>
                    <span className="badge badge-emerald">B.Tech CSE</span>
                  </div>
                </>
              )}
            </div>

            <div className="profile-telemetry-row" aria-label="Profile Key Indicators">
              <div className="telemetry-stat">
                <span className="telemetry-value">
                  <Sparkles size={15} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> AI
                </span>
                <span className="telemetry-label">Applied AI &amp; RAG</span>
              </div>
              <div className="telemetry-stat">
                <span className="telemetry-value">
                  <Briefcase size={15} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> 4.5
                </span>
                <span className="telemetry-label">LPA Offer</span>
              </div>
              <div className="telemetry-stat">
                <span className="telemetry-value">
                  <GraduationCap size={15} style={{ display: 'inline', verticalAlign: 'text-bottom' }} /> CSE
                </span>
                <span className="telemetry-label">B.Tech · 2027</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
