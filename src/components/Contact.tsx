import React, { useEffect, useRef, useState } from 'react';
import emailjs from '@emailjs/browser';
import { AlertCircle, ArrowUpRight, CircleCheck, Info, Loader2, Mail, MapPin, Send } from 'lucide-react';
import { PROFILE, SOCIALS } from '../data/personal';
import { Reveal } from './Reveal';
import { SectionHeading } from './SectionHeading';
import { SocialIcon } from './SocialIcon';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
  company: string;
}

type FieldErrors = Partial<Record<'name' | 'email' | 'subject' | 'message', string>>;

type FormStatus =
  | { state: 'idle' }
  | { state: 'sending' }
  | { state: 'success'; message: string }
  | { state: 'info'; message: string }
  | { state: 'error'; message: string };

const EMPTY_FIELDS: FormFields = {
  name: '',
  email: '',
  subject: '',
  message: '',
  company: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const validate = (values: FormFields): FieldErrors => {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) errors.name = 'Please enter your name.';
  if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (values.subject.trim().length < 3) errors.subject = 'Please add a short subject.';
  if (values.message.trim().length < 10) {
    errors.message = 'Please write at least 10 characters.';
  }
  return errors;
};

const inputClass = (invalid: boolean) =>
  `mt-2 w-full rounded-xl border bg-canvas/50 px-4 py-2.5 text-sm text-ink placeholder:text-muted/40 transition-colors focus:outline-none focus:ring-2 ${
    invalid
      ? 'border-red-400/60 focus:border-red-400 focus:ring-red-400/15'
      : 'border-line focus:border-accent/60 focus:ring-accent/15'
  }`;

export const Contact: React.FC = () => {
  const [fields, setFields] = useState<FormFields>(EMPTY_FIELDS);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<FormStatus>({ state: 'idle' });
  const startedAt = useRef(0);

  useEffect(() => {
    startedAt.current = Date.now();
  }, []);

  const updateField =
    (key: keyof FormFields) =>
    (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      const value = event.target.value;
      setFields((prev) => ({ ...prev, [key]: value }));
      if (key !== 'company' && errors[key]) {
        setErrors((prev) => {
          const next = { ...prev };
          delete next[key];
          return next;
        });
      }
    };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (status.state === 'sending') return;

    const nextErrors = validate(fields);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      setStatus({ state: 'idle' });
      return;
    }

    // Honeypot + minimum time check: silently ignore likely spam submissions.
    if (fields.company.trim().length > 0 || Date.now() - startedAt.current < 2500) {
      setStatus({ state: 'success', message: 'Thanks! Your message has been received.' });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID as string | undefined;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string | undefined;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string | undefined;

    if (!serviceId || !templateId || !publicKey) {
      const body = `Name: ${fields.name}\nEmail: ${fields.email}\n\n${fields.message}`;
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        PROFILE.email,
      )}&su=${encodeURIComponent(fields.subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank', 'noopener,noreferrer');
      setStatus({
        state: 'info',
        message:
          'Gmail should open in a new tab with your message prefilled. If it did not open, please allow pop-ups or email me directly using the address on the left.',
      });
      return;
    }

    setStatus({ state: 'sending' });
    try {
      await emailjs.send(
        serviceId,
        templateId,
        {
          from_name: fields.name,
          from_email: fields.email,
          subject: fields.subject,
          message: fields.message,
        },
        { publicKey },
      );
      setStatus({
        state: 'success',
        message: `Thanks, ${fields.name.trim()}! Your message has been sent. I'll get back to you soon.`,
      });
      setFields(EMPTY_FIELDS);
      startedAt.current = Date.now();
    } catch {
      setStatus({
        state: 'error',
        message:
          'Something went wrong while sending your message. Please try again or email me directly.',
      });
    }
  };

  const statusStyles =
    status.state === 'success' || status.state === 'info'
      ? 'border-emerald-400/25 bg-accent/[0.08] text-emerald-200'
      : 'border-red-400/25 bg-red-500/[0.08] text-red-300';

  return (
    <section id="contact" className="scroll-mt-24 border-t border-line/60 py-20 sm:py-24 lg:py-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <SectionHeading
            eyebrow="Contact"
            title="Let's Connect"
            subtitle="Have an idea, opportunity, or project in mind? Let's build something meaningful together."
          />
        </Reveal>

        <div className="mt-12 grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <div className="space-y-3.5">
              <Reveal>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="group flex items-start gap-4 rounded-2xl border border-line bg-panel/40 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:bg-panel/70"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent-soft">
                    <Mail className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted/60">
                      Email
                    </span>
                    <span className="mt-1 block truncate text-sm font-medium text-ink transition-colors group-hover:text-accent-soft">
                      {PROFILE.email}
                    </span>
                  </span>
                  <ArrowUpRight
                    className="ml-auto h-4 w-4 shrink-0 text-muted/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                    aria-hidden="true"
                  />
                </a>
              </Reveal>

              {SOCIALS.filter((social) => social.id !== 'email').map((social) => (
                <Reveal key={social.id}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start gap-4 rounded-2xl border border-line bg-panel/40 p-5 transition-all duration-300 hover:-translate-y-0.5 hover:border-accent/25 hover:bg-panel/70"
                  >
                    <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent-soft">
                      <SocialIcon id={social.id} className="h-[18px] w-[18px]" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted/60">
                        {social.label}
                      </span>
                      <span className="mt-1 block truncate text-sm font-medium text-ink transition-colors group-hover:text-accent-soft">
                        Connect on {social.label}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="ml-auto h-4 w-4 shrink-0 text-muted/40 transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              ))}

              <Reveal>
                <div className="flex items-start gap-4 rounded-2xl border border-line bg-panel/40 p-5">
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-accent/20 bg-accent/[0.07] text-accent-soft">
                    <MapPin className="h-[18px] w-[18px]" aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-muted/60">
                      Location
                    </span>
                    <span className="mt-1 block text-sm font-medium text-ink">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </Reveal>

              <Reveal>
                <p className="px-1 pt-2 text-[11px] leading-relaxed text-muted/50">
                  Currently open to internships, collaborative projects, and AI-focused
                  opportunities.
                </p>
              </Reveal>
            </div>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="rounded-2xl border border-line bg-panel/40 p-5 sm:p-7">
              <h3 className="text-base font-semibold text-ink">Send a message</h3>
              <p className="mt-1 text-xs text-muted">
                Fill in the form and I&apos;ll get back to you as soon as possible.
              </p>

              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your name"
                      value={fields.name}
                      onChange={updateField('name')}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'name-error' : undefined}
                      className={inputClass(Boolean(errors.name))}
                    />
                    {errors.name ? (
                      <p id="name-error" className="mt-1.5 text-[11px] text-red-400">
                        {errors.name}
                      </p>
                    ) : null}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@example.com"
                      value={fields.email}
                      onChange={updateField('email')}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={inputClass(Boolean(errors.email))}
                    />
                    {errors.email ? (
                      <p id="email-error" className="mt-1.5 text-[11px] text-red-400">
                        {errors.email}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70"
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="What would you like to talk about?"
                    value={fields.subject}
                    onChange={updateField('subject')}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'subject-error' : undefined}
                    className={inputClass(Boolean(errors.subject))}
                  />
                  {errors.subject ? (
                    <p id="subject-error" className="mt-1.5 text-[11px] text-red-400">
                      {errors.subject}
                    </p>
                  ) : null}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted/70"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={5}
                    placeholder="Tell me about your idea, project, or opportunity..."
                    value={fields.message}
                    onChange={updateField('message')}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    className={`${inputClass(Boolean(errors.message))} resize-y`}
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-1.5 text-[11px] text-red-400">
                      {errors.message}
                    </p>
                  ) : null}
                </div>

                <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
                  <label htmlFor="contact-company">Company</label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={fields.company}
                    onChange={updateField('company')}
                  />
                </div>

                {status.state !== 'idle' && status.state !== 'sending' ? (
                  <div
                    role={status.state === 'error' ? 'alert' : 'status'}
                    aria-live="polite"
                    className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${statusStyles}`}
                  >
                    {status.state === 'error' ? (
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : status.state === 'info' ? (
                      <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    ) : (
                      <CircleCheck className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    )}
                    <span>{status.message}</span>
                  </div>
                ) : null}

                <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                  <button
                    type="submit"
                    disabled={status.state === 'sending'}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-semibold text-[#05140f] shadow-[0_16px_40px_-16px_rgba(16,185,129,0.9)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-accent-soft disabled:cursor-not-allowed disabled:opacity-70 disabled:hover:translate-y-0"
                  >
                    {status.state === 'sending' ? (
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    ) : (
                      <Send className="h-4 w-4" aria-hidden="true" />
                    )}
                    {status.state === 'sending' ? 'Sending...' : 'Send Message'}
                  </button>

                  <p className="text-[10.5px] text-muted/50">
                    Your details are only used to reply to your message.
                  </p>
                </div>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
};
