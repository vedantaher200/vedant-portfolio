import { Briefcase, Cpu, GraduationCap, Rocket } from 'lucide-react';
import { PROFILE } from '../../data/profile';

const ABOUT_PILLARS = [
  {
    icon: GraduationCap,
    title: 'Education',
    text: 'B.Tech in Computer Science & Engineering at Sanjivani University, Kopargaon (Expected 2027 · Overall CGPA 7.00).',
  },
  {
    icon: Briefcase,
    title: 'Career',
    text: 'Selected as AI Engineer at Shortfundly (₹4.5 LPA, Chennai — Offer Received) with prior 2-month internship at ByteSwap Solutions, Pune.',
  },
  {
    icon: Cpu,
    title: 'Technical Interests',
    text: 'Artificial Intelligence, Generative AI, LLMs, Retrieval-Augmented Generation (RAG), NLP, and scalable Full-Stack engineering.',
  },
  {
    icon: Rocket,
    title: 'Entrepreneurship',
    text: 'Founder & CFO at AVRMitra, part of the company leadership behind the launch of AJETAS (ajetas.com), guiding financial planning, operations, and business strategy.',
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
      </div>
    </section>
  );
}
