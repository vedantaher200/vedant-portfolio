export interface ContactPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export interface ContactSubmitResult {
  ok: boolean;
  status: 'sent' | 'unconfigured' | 'error';
  message: string;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function validateContactPayload(payload: ContactPayload): string | null {
  if (payload.name.trim().length < 2) {
    return 'Please enter your full name (at least 2 characters).';
  }
  if (!EMAIL_PATTERN.test(payload.email.trim())) {
    return 'Please provide a valid email address.';
  }
  if (payload.subject.trim().length < 3) {
    return 'Please enter a brief subject (at least 3 characters).';
  }
  if (payload.message.trim().length < 10) {
    return 'Please include a message of at least 10 characters.';
  }
  return null;
}

/**
 * Submits the contact form to a configured backend endpoint (e.g. Formspree, Web3Forms, or Supabase Edge Function)
 * via VITE_CONTACT_ENDPOINT. Never fabricates a false success message when no endpoint is configured.
 */
export async function submitContactForm(payload: ContactPayload): Promise<ContactSubmitResult> {
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined;

  if (!endpoint || endpoint.trim().length === 0) {
    return {
      ok: false,
      status: 'unconfigured',
      message:
        'Form delivery endpoint is not configured yet (set VITE_CONTACT_ENDPOINT in .env to enable live email/backend delivery). No message was transmitted.',
    };
  }

  try {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
      },
      body: JSON.stringify({
        name: payload.name.trim(),
        email: payload.email.trim(),
        subject: payload.subject.trim(),
        message: payload.message.trim(),
      }),
    });

    if (!response.ok) {
      return {
        ok: false,
        status: 'error',
        message: `Submission failed with server status ${response.status}. Please verify the configured endpoint or try again later.`,
      };
    }

    return {
      ok: true,
      status: 'sent',
      message: 'Your message has been delivered successfully. Thank you for reaching out!',
    };
  } catch {
    return {
      ok: false,
      status: 'error',
      message: 'Network error while submitting your message. Please check your internet connection.',
    };
  }
}
