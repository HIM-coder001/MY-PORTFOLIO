import { useState } from 'react';
import emailjs from '@emailjs/browser';
import { siteConfig } from '../data/siteConfig.js';


const EMAILJS_SERVICE_ID = 'service_t0avuq8';
const EMAILJS_TEMPLATE_ID = 'template_d4tft7v';
const EMAILJS_PUBLIC_KEY = 'AxNLKI8gaDZ6bhKyh';


function SocialLinkIcon({ icon, className = 'h-5 w-5' }) {
  switch (icon) {
    case 'github':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M12 0C5.37 0 0 5.37 0 12c0 5.3 3.438 9.8 8.205 11.387.6.112.82-.262.82-.582 0-.288-.01-1.048-.015-2.058-3.338.724-4.042-1.61-4.042-1.61-.546-1.387-1.333-1.757-1.333-1.757-1.09-.744.083-.73.083-.73 1.205.084 1.84 1.236 1.84 1.236 1.07 1.835 2.806 1.305 3.492.998.108-.776.418-1.305.76-1.605-2.665-.304-5.466-1.333-5.466-5.93 0-1.31.468-2.382 1.236-3.222-.124-.303-.536-1.523.117-3.176 0 0 1.008-.322 3.3 1.23a11.52 11.52 0 0 1 3-.404 11.48 11.48 0 0 1 3 .404c2.29-1.552 3.295-1.23 3.295-1.23.655 1.653.243 2.873.12 3.176.77.84 1.233 1.912 1.233 3.222 0 4.61-2.805 5.624-5.476 5.92.43.37.815 1.104.815 2.227 0 1.61-.015 2.91-.015 3.31 0 .322.218.698.825.58C20.565 21.795 24 17.295 24 12c0-6.63-5.37-12-12-12Z" />
        </svg>
      );
    case 'linkedin':
      return (
        <svg viewBox="0 0 24 24" className={className} fill="currentColor">
          <path d="M20.447 20.452H17.3v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.45-2.136 2.947v5.659H9.2V9.5h3.038v1.5h.043c.423-.8 1.455-1.645 2.997-1.645 3.205 0 3.8 2.107 3.8 4.845v6.698Z" />
          <path d="M5.337 8.003a1.76 1.76 0 1 1 .001-3.522 1.76 1.76 0 0 1-.001 3.522Z" />
          <path d="M6.8 20.452H3.874V9.5H6.8v10.952Z" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M3 7.5v9c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2v-9" />
          <path d="m3 7.5 9 5.5 9-5.5" />
        </svg>
      );
  }
}

// Spinner SVG shown during sending
function Spinner() {
  return (
    <svg
      className="h-4 w-4 animate-spin"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      aria-hidden="true"
    >
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
  );
}

// Checkmark SVG shown after sent
function CheckIcon() {
  return (
    <svg
      className="h-4 w-4"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={2.5}
      aria-hidden="true"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
    </svg>
  );
}

// Copy icon for the email copy button
function CopyIcon() {
  return (
    <svg
      className="h-3.5 w-3.5"
      xmlns="http://www.w3.org/2000/svg"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <rect x="9" y="9" width="11" height="11" rx="2" />
      <path d="M5 15V6a2 2 0 0 1 2-2h9" />
    </svg>
  );
}

export default function ContactFooter() {
  const [formData, setFormData] = useState({ name: '', email: '', message: '', website: '' });
  // sendStatus: 'idle' | 'sending' | 'sent' | 'error'
  const [sendStatus, setSendStatus] = useState('idle');
  const [copied, setCopied] = useState(false);
  const year = new Date().getFullYear();

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const { name, email, message, website } = formData;

    if (website) return;

    if (!name || !email || !message) {
      setSendStatus('error');
      return;
    }

    setSendStatus('sending');

    try {
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          from_name: name,
          from_email: email,
          message: message,
          to_name: siteConfig.name,
        },
        EMAILJS_PUBLIC_KEY,
      );

      setSendStatus('sent');
      setFormData({ name: '', email: '', message: '', website: '' });

      // Reset button back to idle after 4 seconds
      setTimeout(() => setSendStatus('idle'), 4000);
    } catch (err) {
      console.error('EmailJS error:', err);
      setSendStatus('error');
    }
  };

  // Button label / icon based on status  
  const buttonContent = () => {
    switch (sendStatus) {
      case 'sending':
        return (
          <>
            <Spinner />
            Sending…
          </>
        );
      case 'sent':
        return (
          <>
            <CheckIcon />
            Sent!
          </>
        );
      default:
        return 'Send Message';
    }
  };

  const buttonDisabled = sendStatus === 'sending' || sendStatus === 'sent';

  const buttonClass = [
    'btn-primary w-fit flex items-center gap-2 cursor-pointer transition-all duration-200',
    sendStatus === 'sent' ? 'bg-green-600 hover:bg-green-600' : '',
    sendStatus === 'sending' ? 'opacity-75 cursor-not-allowed' : '',
  ]
    .filter(Boolean)
    .join(' ');

  const elsewhere = siteConfig.socialLinks.filter((link) => link.icon !== 'email');

  return (
    <footer id="contact" className="section-pad border-t border-border-muted">
      <div className="mx-auto max-w-6xl">
        <div className="grid gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:gap-20">
          <div>
            <p className="section-label">05 / Contact</p>
            <h2 className="section-title">Get in touch.</h2>
            <p className="section-subtitle">{siteConfig.contactIntro}</p>

            <form onSubmit={handleSubmit} className="mt-10 grid gap-5">
              <div>
                <label htmlFor="contact-name" className="block font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Name
                </label>
                <input
                  id="contact-name"
                  type="text"
                  autoComplete="name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData((p) => ({ ...p, name: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-border bg-bg-card px-5 py-4 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="contact-email" className="block font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Email
                </label>
                <input
                  id="contact-email"
                  type="email"
                  autoComplete="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData((p) => ({ ...p, email: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-border bg-bg-card px-5 py-4 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <div>
                <label htmlFor="contact-message" className="block font-mono text-[11px] font-medium uppercase tracking-wider text-muted">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={formData.message}
                  onChange={(e) => setFormData((p) => ({ ...p, message: e.target.value }))}
                  className="mt-2 w-full rounded-2xl border border-border bg-bg-card px-5 py-4 text-sm text-white outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20"
                />
              </div>
              <label htmlFor="contact-website" className="sr-only">Website</label>
              <input
                id="contact-website"
                type="text"
                tabIndex="-1"
                autoComplete="off"
                value={formData.website}
                onChange={(e) => setFormData((p) => ({ ...p, website: e.target.value }))}
                className="absolute left-[-9999px] h-px w-px overflow-hidden"
                aria-hidden="true"
              />

              <button
                type="submit"
                disabled={buttonDisabled}
                className={buttonClass}
              >
                {buttonContent()}
              </button>

              <div role="status" aria-live="polite">
                {sendStatus === 'error' && (
                  <p className="text-sm text-red-400">
                    {!formData.name || !formData.email || !formData.message
                      ? 'Please fill out all fields before sending.'
                      : 'Something went wrong. Please try again or email me directly.'}
                  </p>
                )}

                {sendStatus === 'sent' && (
                  <p className="text-sm text-green-400">
                    Message received! I'll get back to you soon.
                  </p>
                )}
              </div>
            </form>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start">
            <dl className="overflow-hidden rounded-2xl border border-white/10 bg-bg-card">
              <div className="px-5 py-4">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">Email</dt>
                <dd className="mt-1.5 flex items-start justify-between gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="break-all text-sm font-medium text-white underline-offset-4 transition hover:text-primary-soft hover:underline"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.03] px-3 text-xs font-medium text-white/85 transition hover:border-white/30 hover:bg-white/10 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                  >
                    {copied ? <CheckIcon /> : <CopyIcon />}
                    {copied ? 'Copied' : 'Copy'}
                    <span className="sr-only"> email address</span>
                  </button>
                </dd>
              </div>
              <div className="border-t border-white/10 px-5 py-4">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">Based in</dt>
                <dd className="mt-1.5 text-sm font-medium text-white">{siteConfig.location} · EAT (UTC+3)</dd>
              </div>
              <div className="border-t border-white/10 px-5 py-4">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">Status</dt>
                <dd className="mt-1.5 inline-flex items-center gap-2 text-sm font-medium text-white">
                  <span className="h-2 w-2 shrink-0 rounded-full bg-primary-soft" aria-hidden="true" />
                  {siteConfig.availability}
                </dd>
              </div>
              <div className="border-t border-white/10 px-5 py-4">
                <dt className="font-mono text-[11px] font-medium uppercase tracking-wider text-muted">Elsewhere</dt>
                <dd className="mt-2.5 flex flex-wrap gap-2">
                  {elsewhere.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-4 py-2 text-xs font-semibold text-white/90 transition hover:border-white/30 hover:bg-white/10 hover:text-white"
                    >
                      <SocialLinkIcon icon={link.icon} className="h-4 w-4" />
                      {link.label}
                    </a>
                  ))}
                </dd>
              </div>
            </dl>
          </aside>
        </div>

        <p className="mt-16 border-t border-border-muted pt-8 text-center text-xs text-muted">
          &copy; {year} {siteConfig.name}. Built with React & Tailwind CSS.
        </p>
      </div>
    </footer>
  );
}
