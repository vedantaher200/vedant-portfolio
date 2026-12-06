import { Briefcase, Cpu, ExternalLink, GraduationCap, Rocket } from 'lucide-react';
import { PROFILE, SOCIAL_PROFILES } from '../../data/profile';
import { SocialBrandIcon } from '../Icons/BrandIcons';

const ABOUT_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Education',
    text: 'B.Tech in Computer Science & Engineering at Sanjivani University, Kopargaon (Expected 2027 · Overall CGPA 7.00).',
  },
  {
    icon: Briefcase,
    title: 'Career',
    text: 'Incoming AI Engineer at Shortfundly, Chennai (₹4.5 LPA — Offer Received, pre-joining) with a prior 2-month internship at ByteSwap Solutions, Pune.',
  },
  {
    icon: Cpu,
    title: 'Technical Interests',
    text: 'Artificial Intelligence, Generative AI, LLMs, Retrieval-Augmented Generation (RAG), NLP, and scalable Full-Stack engineering.',
  },
  {
    icon: Rocket,
    title: 'Entrepreneurship',
    text: 'Founder & Chief Financial Officer (CFO) at AVRMitra, part of the company leadership behind the launch of AJETAS (ajetas.com), guiding financial planning, operations, and business strategy.',
  },
];

const ABOUT_PORTRAITS = [
  {
    src: '/images/vedant-aher-professional-portrait-01.jpeg',
    alt: 'Vedant Ramdas Aher – Full-Length Formal Outdoor Portrait',
    caption: 'Vedant Ramdas Aher — Formal outdoor campus portrait',
    width: 1512,
    height: 2016,
  },
  {
    src: '/images/vedant-aher-professional-portrait-02.jpeg',
    alt: 'Vedant Ramdas Aher – Sanjivani University Blazer Portrait',
    caption: 'Vedant Ramdas Aher — B.Tech CSE, Sanjivani University',
    width: 3024,
    height: 4032,
  },
];

export function About() {
  return (
    <section id="about" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">About Me</span>
          <h2 className="section-title">
            Engineering Intelligent Systems &amp; Building Venture Foundations
          </h2>
          <p className="section-subtitle">
            Combining Computer Science rigor, applied Generative AI, full-stack software delivery,
            and startup financial leadership.
          </p>
        </div>

        <div className="about-grid">
          <article className="glass-card about-prose">
            <h3 style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>
              {PROFILE.fullName}
            </h3>
            {PROFILE.aboutSummary.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}

            <div className="about-verified-profiles">
              <span className="about-links-eyebrow mono">Verified Profiles &amp; Contact</span>
              <div className="about-profile-links">
                {SOCIAL_PROFILES.map((item) => (
                  <a
                    key={item.id}
                    href={item.url}
                    target={item.isExternal ? '_blank' : undefined}
                    rel={item.isExternal ? 'noopener noreferrer' : undefined}
                    aria-label={item.ariaLabel}
                    className="about-profile-pill"
                  >
                    <SocialBrandIcon
                      platform={item.id}
                      size={15}
                      style={{ color: 'var(--electric-blue)', flexShrink: 0 }}
                    />
                    <span>{item.id === 'email' ? item.displayValue : item.label}</span>
                    {item.isExternal && (
                      <ExternalLink size={12} style={{ color: 'var(--text-muted)', flexShrink: 0 }} aria-hidden="true" />
                    )}
                  </a>
                ))}
              </div>
            </div>
          </article>

          <div className="about-cards-grid">
            {ABOUT_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article key={pillar.title} className="glass-card glass-card-interactive info-mini-card">
                  <div className="info-mini-icon" aria-hidden="true">
                    <Icon size={18} />
                  </div>
                  <h3 className="info-mini-title">{pillar.title}</h3>
                  <p className="info-mini-text">{pillar.text}</p>
                </article>
              );
            })}
          </div>
        </div>

        <div className="about-portraits-row" aria-label="Additional Portraits of Vedant Ramdas Aher">
          {ABOUT_PORTRAITS.map((photo) => (
            <figure key={photo.src} className="glass-card glass-card-interactive about-portrait-card">
              <div className="about-portrait-media">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  width={photo.width}
                  height={photo.height}
                  loading="lazy"
                  decoding="async"
                  className="about-portrait-img"
                />
              </div>
              <figcaption className="about-portrait-caption">{photo.caption}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
