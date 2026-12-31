import { useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, AlertCircle, CheckCircle2, ArrowRight, Phone } from 'lucide-react';
import { GithubIcon } from '../ui/SocialIcons';
import { siteConfig } from '../../data/siteConfig';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [botField, setBotField] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<FormStatus>('idle');
  const [statusNote, setStatusNote] = useState('');
  const [copied, setCopied] = useState(false);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = siteConfig.links.email;
    }
  };

  const validate = () => {
    const next: Record<string, string> = {};
    if (!name.trim()) next.name = 'Required.';
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Enter a valid email.';
    }
    if (!subject.trim()) next.subject = 'Required.';
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Write at least 10 characters.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botField) return;
    if (!validate()) return;

    setStatus('submitting');
    setStatusNote('');

    const jsonPayload = {
      'bot-field': botField,
      name: name.trim(),
      email: email.trim(),
      subject: subject.trim(),
      message: message.trim(),
    };

    try {
      // Try the right endpoint for each host:
      // - Netlify (.netlify.app): direct function path first (zero redirect issues!)
      // - Local / Vercel / Custom domain: /api/contact first, then Netlify function path
      const endpoints = window.location.hostname.endsWith('.netlify.app')
        ? ['/.netlify/functions/contact', '/api/contact']
        : ['/api/contact', '/.netlify/functions/contact'];

      let lastError = '';

      for (const endpoint of endpoints) {
        const apiRes = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(jsonPayload),
        });

        const isJson = apiRes.headers.get('content-type')?.includes('application/json');

        if (apiRes.ok && isJson) {
          const data = (await apiRes.json().catch(() => ({}))) as {
            message?: string;
            emailSent?: boolean;
          };
          setStatus(data.emailSent === false ? 'error' : 'success');
          setStatusNote(
            data.emailSent === false
              ? data.message ?? `Saved locally only — configure RESEND_API_KEY to receive emails at ${siteConfig.email}.`
              : data.message ?? 'Message sent — thank you for reaching out!'
          );
          setName('');
          setEmail('');
          setSubject('');
          setMessage('');
          return;
        }

        if (isJson) {
          const errData = (await apiRes.json().catch(() => ({}))) as { error?: string };
          lastError = errData.error ?? `HTTP ${apiRes.status}`;
          if (errData.error === 'email_provider_not_configured') {
            break;
          }
          // Real validation/provider error (400/429/500) — surface immediately
          if (apiRes.status !== 404) {
            throw new Error(lastError);
          }
        } else {
          lastError = `HTTP ${apiRes.status}`;
        }
      }

      // Final fallback: Netlify Forms (if deployed without RESEND_API_KEY)
      const formPayload = new URLSearchParams({
        'form-name': 'contact',
        'bot-field': botField,
        name: jsonPayload.name,
        email: jsonPayload.email,
        subject: jsonPayload.subject,
        message: jsonPayload.message,
      });
      const netlifyRes = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: formPayload.toString(),
      });
      if (netlifyRes.ok) {
        setStatus('success');
        setStatusNote('Message received — thank you for reaching out.');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      }

      throw new Error(lastError || `HTTP ${netlifyRes.status}`);
    } catch (err) {
      setStatus('error');
      const msg = err instanceof Error ? err.message : '';
      setStatusNote(
        msg && !msg.startsWith('HTTP ')
          ? msg
          : `Could not submit right now. Please email ${siteConfig.email}.`
      );
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 relative bg-[#F6F4EE]">
      <div className="relative z-10 mx-auto grid max-w-[1120px] divide-y divide-[#111317]/10 lg:grid-cols-12 lg:divide-x lg:divide-y-0">
        <div className="flex flex-col justify-between gap-10 px-5 py-14 sm:px-8 lg:col-span-5 lg:pr-10 lg:py-16">
          <div>
            <div className="mb-4 flex items-center gap-3 font-mono text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A5E00]">
              <span>04 · Contact</span>
            </div>

            <h2 className="font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] text-[#0B0D12] sm:text-4xl">
              Let&apos;s Talk{' '}
              <span className="font-serif italic font-normal text-[#9A5E00]">
                Engineering.
              </span>
            </h2>

            <p className="mt-5 text-[15px] leading-relaxed text-[#3F4452]">
              Open to exploring DevOps, Cloud, AI, and engineering opportunities. Always
              interested in meaningful technical conversations and collaborations.
            </p>
          </div>

          <div className="space-y-6 border-t border-[#111317]/12 pt-8">
            <div>
              <p className="font-mono text-[12.5px] uppercase tracking-[0.16em] text-[#242833]">
                Direct Email
              </p>
              <div className="mt-1.5 flex flex-wrap items-center gap-3">
                <a
                  href={siteConfig.links.email}
                  className="editorial-link break-all font-display text-lg font-semibold text-[#0B0D12] hover:text-[#9A5E00] sm:break-normal sm:text-2xl"
                >
                  {siteConfig.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="text-[#3F4452] transition hover:text-[#9A5E00]"
                >
                  {copied ? <Check className="h-4 w-4 text-[#EAB308]" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <div>
              <p className="font-mono text-[12.5px] uppercase tracking-[0.16em] text-[#EAB308]">
                Phone (From Resume)
              </p>
              <a
                href={siteConfig.links.phone}
                className="editorial-link mt-1.5 font-display text-lg font-semibold text-[#0B0D12] hover:text-[#EAB308]"
              >
                <Phone className="h-4 w-4 text-[#EAB308]" />
                {siteConfig.phone}
              </a>
            </div>

            <div>
              <p className="font-mono text-[12.5px] uppercase tracking-[0.16em] text-[#9A5E00]">
                Recruiter Preferred
              </p>
              <a
                href={siteConfig.links.linkedin}
                target="_blank"
                rel="noreferrer"
                className="editorial-link mt-1.5 break-all font-display text-lg font-semibold text-[#0B0D12] hover:text-[#9A5E00] sm:break-normal sm:text-xl"
              >
                LinkedIn / jay-porwal-1b0a79259
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div>
              <p className="font-mono text-[12.5px] uppercase tracking-[0.16em] text-[#242833]">
                Public Repositories
              </p>
              <a
                href={siteConfig.links.github}
                target="_blank"
                rel="noreferrer"
                className="editorial-link mt-1.5 break-all font-display text-lg font-semibold text-[#0B0D12] hover:text-[#9A5E00] sm:break-normal sm:text-xl"
              >
                <GithubIcon className="h-4 w-4 text-[#9A5E00]" />
                github.com/JAYPORWAL
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>

            <div className="flex flex-wrap gap-5 pt-2 font-mono text-xs uppercase tracking-[0.12em] text-[#3F4452]">
              <a href={siteConfig.links.github} target="_blank" rel="noreferrer" className="hover:text-[#9A5E00]">
                GitHub ↗
              </a>
              <a href={siteConfig.links.instagram} target="_blank" rel="noreferrer" className="hover:text-[#8F4F00]">
                Instagram ↗
              </a>
              <a href={siteConfig.links.kreato} target="_blank" rel="noreferrer" className="hover:text-[#242833]">
                Kreato ↗
              </a>
            </div>
          </div>
        </div>

        <div className="px-5 py-20 sm:px-8 lg:col-span-7 lg:px-12 lg:py-24">
          <form
            name="contact"
            method="POST"
            data-netlify="true"
            data-netlify-honeypot="bot-field"
            onSubmit={handleSubmit}
            noValidate
            className="space-y-8"
          >
            <input type="hidden" name="form-name" value="contact" />
            <p className="hidden" aria-hidden="true">
              <label>
                Leave empty: <input name="bot-field" value={botField} onChange={(e) => setBotField(e.target.value)} tabIndex={-1} />
              </label>
            </p>

            <div className="grid gap-8 sm:grid-cols-2">
              <div>
                <label htmlFor="contact-name" className="font-mono text-[12.5px] uppercase tracking-[0.18em] text-[#3F4452]">
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    if (errors.name) setErrors((p) => ({ ...p, name: '' }));
                  }}
                  placeholder="Your full name"
                  className="wire-input mt-1"
                />
                {errors.name && <p className="mt-1.5 font-mono text-[12px] text-[#9A5E00]">{errors.name}</p>}
              </div>

              <div>
                <label htmlFor="contact-email" className="font-mono text-[12.5px] uppercase tracking-[0.18em] text-[#3F4452]">
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (errors.email) setErrors((p) => ({ ...p, email: '' }));
                  }}
                  placeholder="you@company.com"
                  className="wire-input mt-1"
                />
                {errors.email && <p className="mt-1.5 font-mono text-[12px] text-[#9A5E00]">{errors.email}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="contact-subject" className="font-mono text-[12.5px] uppercase tracking-[0.18em] text-[#3F4452]">
                Subject *
              </label>
              <input
                id="contact-subject"
                name="subject"
                type="text"
                required
                value={subject}
                onChange={(e) => {
                  setSubject(e.target.value);
                  if (errors.subject) setErrors((p) => ({ ...p, subject: '' }));
                }}
                placeholder="Role opportunity, collaboration, or conversation"
                className="wire-input mt-1"
              />
              {errors.subject && <p className="mt-1.5 font-mono text-[12px] text-[#9A5E00]">{errors.subject}</p>}
            </div>

            <div>
              <label htmlFor="contact-message" className="font-mono text-[12.5px] uppercase tracking-[0.18em] text-[#3F4452]">
                Message *
              </label>
              <textarea
                id="contact-message"
                name="message"
                rows={4}
                required
                value={message}
                onChange={(e) => {
                  setMessage(e.target.value);
                  if (errors.message) setErrors((p) => ({ ...p, message: '' }));
                }}
                placeholder="Tell me about what you're working on..."
                className="wire-input mt-1 resize-none"
              />
              {errors.message && <p className="mt-1.5 font-mono text-[12px] text-[#9A5E00]">{errors.message}</p>}
            </div>

            {status === 'success' && (
              <div role="status" className="flex items-start gap-2.5 rounded-xl border border-[#16A34A]/35 bg-[#ECFDF5] p-3.5 text-sm font-medium text-[#14532D]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#15803D]" />
                <span>{statusNote}</span>
              </div>
            )}
            {status === 'error' && (
              <div role="alert" className="flex items-start gap-2.5 rounded-xl border border-[#DC2626]/35 bg-[#FEF2F2] p-3.5 text-sm font-medium text-[#7F1D1D]">
                <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B91C1C]" />
                <span>{statusNote}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={status === 'submitting'}
              className="group inline-flex items-center gap-3 rounded-full bg-[#FACC15] px-8 py-3.5 font-mono text-xs font-bold uppercase tracking-[0.14em] text-[#0B0D12] transition hover:bg-[#111317] hover:text-white disabled:opacity-60"
            >
              <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
