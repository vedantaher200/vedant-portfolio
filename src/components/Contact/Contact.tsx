import { useState } from 'react';
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  ExternalLink,
  Loader2,
  Mail,
  Send,
} from 'lucide-react';
import { SocialBrandIcon } from '../Icons/BrandIcons';
import { PROFILE, SOCIAL_PROFILES } from '../../data/profile';
import {
  submitContactForm,
  validateContactPayload,
  type ContactPayload,
} from '../../services/contactService';

type FormStatus =
  | { state: 'idle' }
  | { state: 'loading' }
  | { state: 'success'; message: string }
  | { state: 'unconfigured'; message: string }
  | { state: 'error'; message: string };

export function Contact() {
  const [formData, setFormData] = useState<ContactPayload>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();

    const validationError = validateContactPayload(formData);
    if (validationError) {
      setStatus({ state: 'error', message: validationError });
      return;
    }

    setStatus({ state: 'loading' });
    const result = await submitContactForm(formData);

    if (result.ok) {
      setStatus({ state: 'success', message: result.message });
      setFormData({ name: '', email: '', subject: '', message: '' });
    } else if (result.status === 'unconfigured') {
      setStatus({ state: 'unconfigured', message: result.message });
    } else {
      setStatus({ state: 'error', message: result.message });
    }
  }

  const verifiedLinks = [
    ...SOCIAL_PROFILES.map((item) => ({
      ...item,
      icon: (
        <SocialBrandIcon
          platform={item.id}
          size={20}
          style={{ color: 'var(--electric-blue)', flexShrink: 0 }}
        />
      ),
    })),
    {
      id: 'avrmitra',
      label: 'AVRMitra Website',
      url: PROFILE.avrmitraUrl,
      ariaLabel: 'AVRMitra website (opens in a new tab)',
      icon: (
        <Building2
          size={20}
          style={{ color: 'var(--electric-blue)', flexShrink: 0 }}
          aria-hidden="true"
        />
      ),
    },
  ];

  return (
    <section id="contact" className="section section-alt">
      <div className="container">
        <div className="section-header">
          <span className="section-eyebrow">Contact</span>
          <h2 className="section-title">Let&apos;s Connect &amp; Collaborate</h2>
          <p className="section-subtitle">
            Reach out regarding AI Engineering, Full-Stack software builds, or AVRMitra startup
            inquiries.
          </p>
        </div>

        <div className="contact-grid">
          <aside className="glass-card contact-info-card">
            <h3 style={{ fontSize: '1.35rem', marginBottom: '0.45rem' }}>
              Verified Profiles &amp; Channels
            </h3>
            <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem' }}>
              Connect via verified public links below or submit a direct inquiry using the contact
              form.
            </p>

            <div className="contact-links-list">
              {verifiedLinks.map((item) => (
                <a
                  key={item.id}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={item.ariaLabel}
                  className="contact-link-row"
                >
                  {item.icon}
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: '0.94rem' }}>{item.label}</strong>
                    <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {item.url}
                    </span>
                  </div>
                  <ExternalLink
                    size={15}
                    className="contact-link-arrow"
                    style={{ flexShrink: 0, color: 'var(--text-muted)' }}
                    aria-hidden="true"
                  />
                </a>
              ))}

              {PROFILE.email && (
                <a href={`mailto:${PROFILE.email}`} className="contact-link-row">
                  <Mail size={20} style={{ color: 'var(--electric-blue)', flexShrink: 0 }} aria-hidden="true" />
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <strong style={{ display: 'block', fontSize: '0.94rem' }}>Email</strong>
                    <span className="mono" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                      {PROFILE.email}
                    </span>
                  </div>
                </a>
              )}
            </div>
          </aside>

          <form className="glass-card contact-form-card" onSubmit={handleSubmit} noValidate>
            <h3 style={{ fontSize: '1.35rem', marginBottom: '1rem' }}>Send a Direct Message</h3>

            <div className="form-grid">
              <div className="form-grid form-grid-2">
                <div className="field-group">
                  <label htmlFor="contact-name" className="field-label">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    className="field-input"
                    value={formData.name}
                    onChange={(e) => setFormData((prev) => ({ ...prev, name: e.target.value }))}
                    placeholder="Your full name"
                    autoComplete="name"
                    required
                  />
                </div>

                <div className="field-group">
                  <label htmlFor="contact-email" className="field-label">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    className="field-input"
                    value={formData.email}
                    onChange={(e) => setFormData((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@domain.com"
                    autoComplete="email"
                    required
                  />
                </div>
              </div>

              <div className="field-group">
                <label htmlFor="contact-subject" className="field-label">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  className="field-input"
                  value={formData.subject}
                  onChange={(e) => setFormData((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Project collaboration, AI role, or AVRMitra inquiry"
                  required
                />
              </div>

              <div className="field-group">
                <label htmlFor="contact-message" className="field-label">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  className="field-textarea"
                  value={formData.message}
                  onChange={(e) => setFormData((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Write your message here..."
                  required
                />
              </div>

              {status.state === 'success' && (
                <div className="form-alert is-success" role="status">
                  <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'error' && (
                <div className="form-alert is-error" role="alert">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              {status.state === 'unconfigured' && (
                <div className="form-alert is-warning" role="status">
                  <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
                  <span>{status.message}</span>
                </div>
              )}

              <div>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={status.state === 'loading'}
                >
                  {status.state === 'loading' ? (
                    <>
                      <Loader2 size={16} aria-hidden="true" />
                      Sending Message...
                    </>
                  ) : (
                    <>
                      <Send size={16} aria-hidden="true" />
                      Send Message
                    </>
                  )}
                </button>
              </div>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
