import { PROFILE, SOCIAL_PROFILES } from '../../data/profile';
import { SocialBrandIcon } from '../Icons/BrandIcons';

const CURRENT_YEAR = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>
          <strong style={{ display: 'block', fontSize: '1rem' }}>{PROFILE.fullName}</strong>
          <span style={{ fontSize: '0.86rem', color: 'var(--text-secondary)' }}>
            Incoming AI Engineer (Shortfundly) · Founder &amp; CFO at AVRMitra · B.Tech CSE, Sanjivani University
          </span>
        </div>

        <nav className="footer-links" aria-label="Footer Links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#projects">Projects</a>
          <a href="#leadership">AVRMitra</a>
          <a href={PROFILE.avrmitraCfoUrl} target="_blank" rel="noopener noreferrer">
            AVRMitra CFO Profile
          </a>
          <a href="#contact">Contact</a>
        </nav>

        <div className="footer-end">
          <div className="footer-socials" aria-label="Verified Profile & Contact Links">
            {SOCIAL_PROFILES.map((social) => (
              <a
                key={social.id}
                href={social.url}
                target={social.isExternal ? '_blank' : undefined}
                rel={social.isExternal ? 'noopener noreferrer' : undefined}
                aria-label={social.ariaLabel}
                title={social.label}
                className="footer-social-link"
              >
                <SocialBrandIcon platform={social.id} size={17} />
              </a>
            ))}
          </div>

          <span className="mono" style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
            © {CURRENT_YEAR} {PROFILE.fullName}
          </span>
        </div>
      </div>
    </footer>
  );
}
