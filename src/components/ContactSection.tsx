import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import type { SocialLink } from '../data';
import { RevealCard } from './RevealCard';

interface ContactSectionProps {
  email: string;
  phone: string;
  location: string;
  socials: SocialLink[];
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const EMPTY_FORM: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactSection({ email, phone, location, socials }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(EMPTY_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [lastMailtoUrl, setLastMailtoUrl] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = (form: FormValues): FormErrors => {
    const next: FormErrors = {};
    if (!form.name.trim()) next.name = 'Please enter your name.';
    if (!form.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!EMAIL_PATTERN.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.message.trim()) {
      next.message = 'Please add a short message.';
    } else if (form.message.trim().length < 10) {
      next.message = 'Message should be at least 10 characters.';
    }
    return next;
  };

  const handleChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
    if (status !== 'idle') setStatus('idle');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    const subject = values.subject.trim() || `Portfolio inquiry from ${values.name.trim()}`;
    const body = [
      `Name: ${values.name.trim()}`,
      `Email: ${values.email.trim()}`,
      '',
      values.message.trim(),
    ].join('\n');

    const mailtoUrl = `mailto:${encodeURIComponent(email)}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;

    setLastMailtoUrl(mailtoUrl);
    setStatus('success');

    try {
      const anchor = document.createElement('a');
      anchor.href = mailtoUrl;
      anchor.style.display = 'none';
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } catch {
      // Fallback link stays visible in the confirmation state.
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const inputBaseClass =
    'mt-1.5 w-full rounded-2xl border bg-[#F5F7FA]/85 px-4 py-3 text-[14px] text-[#0F1114] placeholder:text-[#868E96] transition-colors focus:bg-white dark:bg-[#1B1E23] dark:text-[#F3F4F6] dark:placeholder:text-[#6B7280] dark:focus:bg-[#1F2329]';

  return (
    <RevealCard id="contact">
      <div className="mb-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#68707A] dark:text-[#9CA3AF]">
          Contact
        </p>
        <h2 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#0F1114] dark:text-white sm:text-3xl">
          Get in touch
        </h2>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-5">
          <p className="text-[15px] leading-relaxed text-[#525862] dark:text-[#B4BBC4]">
            Available for full-stack, backend, and AI-integrated engineering roles or project
            collaborations. Reach out directly or prepare an email draft with the form.
          </p>

          <ul className="mt-6 space-y-4 text-[14px]">
            <li className="flex items-start gap-3">
              <Mail
                className="mt-0.5 h-4 w-4 shrink-0 text-[#68707A] dark:text-[#9CA3AF]"
                aria-hidden="true"
              />
              <div className="min-w-0">
                <a
                  href={`mailto:${email}`}
                  className="break-all font-medium text-[#0F1114] underline-offset-4 hover:underline dark:text-white"
                >
                  {email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="mt-1 inline-flex items-center gap-1.5 font-mono text-[11px] text-[#68707A] transition-colors hover:text-[#0F1114] dark:text-[#9CA3AF] dark:hover:text-white"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Copy address</span>
                    </>
                  )}
                </button>
              </div>
            </li>

            <li className="flex items-center gap-3">
              <Phone
                className="h-4 w-4 shrink-0 text-[#68707A] dark:text-[#9CA3AF]"
                aria-hidden="true"
              />
              <a
                href={`tel:${phone}`}
                className="font-mono text-[13px] tabular-nums text-[#2C3138] hover:text-[#0F1114] hover:underline dark:text-[#D1D5DB] dark:hover:text-white"
              >
                {phone}
              </a>
            </li>

            <li className="flex items-center gap-3">
              <MapPin
                className="h-4 w-4 shrink-0 text-[#68707A] dark:text-[#9CA3AF]"
                aria-hidden="true"
              />
              <span className="text-[#2C3138] dark:text-[#D1D5DB]">{location}</span>
            </li>
          </ul>

          <div className="mt-7 flex flex-wrap gap-2.5">
            {socials
              .filter((social) => social.id !== 'email')
              .map((social) => (
                <a
                  key={social.id}
                  href={social.href}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="glass-btn-light inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-mono text-[11px] font-medium"
                >
                  <span>{social.label}</span>
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} noValidate className="space-y-4 md:col-span-7">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor="contact-name"
                className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C646E] dark:text-[#9CA3AF]"
              >
                Name
              </label>
              <input
                id="contact-name"
                name="name"
                type="text"
                autoComplete="name"
                value={values.name}
                onChange={(e) => handleChange('name', e.target.value)}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                placeholder="Your name"
                className={`${inputBaseClass} ${
                  errors.name
                    ? 'border-[#B42318] dark:border-[#F87171]'
                    : 'border-[#E1E5EA] dark:border-[#2C3037]'
                }`}
              />
              {errors.name && (
                <p id="contact-name-error" className="mt-1.5 text-[12px] text-[#B42318] dark:text-[#FCA5A5]">
                  {errors.name}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="contact-email"
                className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C646E] dark:text-[#9CA3AF]"
              >
                Email
              </label>
              <input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                value={values.email}
                onChange={(e) => handleChange('email', e.target.value)}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                placeholder="you@example.com"
                className={`${inputBaseClass} ${
                  errors.email
                    ? 'border-[#B42318] dark:border-[#F87171]'
                    : 'border-[#E1E5EA] dark:border-[#2C3037]'
                }`}
              />
              {errors.email && (
                <p id="contact-email-error" className="mt-1.5 text-[12px] text-[#B42318] dark:text-[#FCA5A5]">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div>
            <label
              htmlFor="contact-subject"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C646E] dark:text-[#9CA3AF]"
            >
              Subject (optional)
            </label>
            <input
              id="contact-subject"
              name="subject"
              type="text"
              value={values.subject}
              onChange={(e) => handleChange('subject', e.target.value)}
              placeholder="Role inquiry or project scope"
              className={`${inputBaseClass} border-[#E1E5EA] dark:border-[#2C3037]`}
            />
          </div>

          <div>
            <label
              htmlFor="contact-message"
              className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5C646E] dark:text-[#9CA3AF]"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              rows={4}
              value={values.message}
              onChange={(e) => handleChange('message', e.target.value)}
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? 'contact-message-error' : undefined}
              placeholder="Tell me a bit about the role or project..."
              className={`${inputBaseClass} resize-y ${
                errors.message
                  ? 'border-[#B42318] dark:border-[#F87171]'
                  : 'border-[#E1E5EA] dark:border-[#2C3037]'
              }`}
            />
            {errors.message && (
              <p id="contact-message-error" className="mt-1.5 text-[12px] text-[#B42318] dark:text-[#FCA5A5]">
                {errors.message}
              </p>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="submit"
              className="glass-btn-dark inline-flex items-center gap-2 rounded-full px-6 py-3 text-[13px] font-semibold"
            >
              <span>Open email draft</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {status === 'success' && (
              <button
                type="button"
                onClick={() => {
                  setValues(EMPTY_FORM);
                  setStatus('idle');
                  setErrors({});
                }}
                className="glass-btn-light rounded-full px-4 py-2.5 text-[12px] font-semibold"
              >
                <span>Clear form</span>
              </button>
            )}
          </div>

          {status === 'error' && (
            <p
              role="alert"
              className="rounded-2xl border border-[#F3D0CE] bg-[#FEF3F2] px-4 py-3 text-[13px] text-[#912018] dark:border-[#5C2323] dark:bg-[#2A1515] dark:text-[#FCA5A5]"
            >
              Please fix the highlighted fields above before opening your email draft.
            </p>
          )}

          {status === 'success' && (
            <div
              role="status"
              className="rounded-2xl border border-[#DDE3E8] bg-[#F5F7F9]/90 px-4 py-3 text-[13px] text-[#1F242B] dark:border-[#2C313A] dark:bg-[#1C1F25] dark:text-[#E5E7EB]"
            >
              <p className="font-medium">Email draft prepared for your mail app.</p>
              <p className="mt-1 text-[#525862] dark:text-[#9CA3AF]">
                If it didn&apos;t open automatically,{' '}
                <a
                  href={lastMailtoUrl}
                  className="font-medium text-[#0F1114] underline underline-offset-4 dark:text-white"
                >
                  launch the draft here
                </a>{' '}
                or copy <span className="font-mono text-[12px]">{email}</span>.
              </p>
            </div>
          )}
        </form>
      </div>
    </RevealCard>
  );
}
