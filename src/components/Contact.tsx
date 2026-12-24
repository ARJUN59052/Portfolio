import React, { useRef, useState } from 'react';
import { toast } from 'react-toastify';
import { ArrowUpRight, Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import { FaEnvelope, FaWhatsapp } from 'react-icons/fa';
import { SiGmail } from 'react-icons/si';
import ContactData from '../data/contact';
import { ScrollReveal } from './motion/MotionPrimitives';

interface FallbackPayload {
  name: string;
  gmailUrl: string;
  whatsappUrl: string;
  mailtoUrl: string;
}

const Contact: React.FC = () => {
  const formRef = useRef<HTMLFormElement | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionFallback, setSubmissionFallback] = useState<FallbackPayload | null>(null);
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ContactData.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      toast.info(`Email: ${ContactData.email}`);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formRef.current) return;

    const formData = new FormData(formRef.current);
    const name = String(formData.get('user_name') || '').trim();
    const email = String(formData.get('user_email') || '').trim();
    const subject = String(formData.get('subject') || 'Portfolio Inquiry').trim() || 'Portfolio Inquiry';
    const message = String(formData.get('message') || '').trim();

    if (!name || !email || !message) {
      toast.warning('Please fill in your name, email, and message.');
      return;
    }

    setIsSubmitting(true);
    setSubmissionFallback(null);
    const toastId = toast.loading('Sending message to Arjun...');

    let sent = false;
    const web3formsKey =
      ContactData.web3formsKey ||
      (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ||
      '';

    if (web3formsKey) {
      try {
        const res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3formsKey,
            name,
            email,
            subject: `[Portfolio] ${subject} - from ${name}`,
            message,
          }),
        });
        const data = await res.json();
        if (data.success === true || data.success === 'true') {
          sent = true;
        }
      } catch (err) {
        console.warn('Web3Forms attempt error:', err);
      }
    }

    if (!sent) {
      try {
        const res = await fetch(`https://formsubmit.co/ajax/${ContactData.email}`, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name,
            email,
            subject,
            _subject: `[Portfolio] ${subject} - from ${name}`,
            message,
            _captcha: 'false',
            _template: 'table',
          }),
        });

        const data = await res.json().catch(() => null);
        if (res.ok && data && (data.success === true || data.success === 'true')) {
          sent = true;
        } else if (data?.message) {
          console.warn('FormSubmit response:', data.message);
        }
      } catch (err) {
        console.warn('FormSubmit attempt error:', err);
      }
    }

    setIsSubmitting(false);

    if (sent) {
      toast.update(toastId, {
        render: 'Message delivered successfully to Arjun!',
        type: 'success',
        isLoading: false,
        autoClose: 5000,
      });
      formRef.current.reset();
      setSubmissionFallback(null);
    } else {
      toast.update(toastId, {
        render: 'Choose 1-Click Gmail or WhatsApp below to deliver your message directly!',
        type: 'info',
        isLoading: false,
        autoClose: 6000,
      });

      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
        ContactData.email
      )}&su=${encodeURIComponent(`[Portfolio] ${subject} - from ${name}`)}&body=${encodeURIComponent(
        `Hi Arjun,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
      )}`;

      const whatsappText = encodeURIComponent(
        `Hi Arjun,\n\nName: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`
      );
      const whatsappUrl = `https://wa.me/918122129005?text=${whatsappText}`;

      const mailtoUrl = `mailto:${ContactData.email}?subject=${encodeURIComponent(
        `[Portfolio] ${subject} - from ${name}`
      )}&body=${encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\nMessage:\n${message}`)}`;

      setSubmissionFallback({
        name,
        gmailUrl,
        whatsappUrl,
        mailtoUrl,
      });
    }
  };

  return (
    <section id="contact" className="section-pad bg-transparent text-ink">
      <div className="wrap">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column */}
          <ScrollReveal className="lg:col-span-5 text-left flex flex-col">
            <span className="font-mono text-xs uppercase tracking-widest text-ink-soft mb-4 text-crisp">
              Initiate Contact
            </span>
            <h2 className="font-display text-5xl sm:text-6xl md:text-7xl font-bold tracking-[-0.04em] leading-[0.95] text-ink mb-6 text-crisp">
              Let&apos;s talk.
            </h2>
            <p className="text-base sm:text-lg text-ink-soft leading-relaxed max-w-md text-crisp">
              Whether it&apos;s a full-time software/systems role, embedded IoT build, or freelance web project, my inbox is open.
            </p>

            {/* Social Links */}
            <div className="flex flex-wrap gap-x-6 gap-y-2 mt-7">
              {ContactData.links.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.name}
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 py-2 text-sm font-medium text-ink hover:text-sky-300 hover:underline underline-offset-4 text-crisp"
                  >
                    <Icon className="w-4 h-4 text-ink-soft" />
                    <span>{item.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-ink-soft" />
                  </a>
                );
              })}
            </div>

            {/* Direct Contact Metadata */}
            <div className="mt-9 pt-6 border-t border-line space-y-4">
              <div className="flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${ContactData.email}`}
                  className="inline-flex items-center gap-2.5 text-base sm:text-lg font-semibold text-ink hover:underline underline-offset-4 break-all text-crisp"
                >
                  <Mail className="w-4 h-4 text-ink-soft shrink-0" />
                  <span>{ContactData.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-line bg-surface text-xs font-mono text-ink-soft hover:text-ink transition-colors cursor-pointer"
                >
                  {copied ? (
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                  ) : (
                    <Copy className="w-3.5 h-3.5" />
                  )}
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              {ContactData.phone && (
                <a
                  href={`tel:${ContactData.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-2.5 text-sm text-ink-soft hover:text-ink transition-colors text-crisp"
                >
                  <Phone className="w-4 h-4 shrink-0" />
                  <span>{ContactData.phone}</span>
                </a>
              )}

              <div className="flex items-center gap-2.5 text-sm text-ink-soft text-crisp">
                <MapPin className="w-4 h-4 shrink-0" />
                <span>{ContactData.address}</span>
              </div>
            </div>
          </ScrollReveal>

          {/* Right Column: Minimalist Editorial Form */}
          <ScrollReveal delay={0.1} className="lg:col-span-7 text-left">
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-7 p-6 sm:p-8 rounded-3xl liquid-glass"
            >
              <div>
                <label
                  htmlFor="user_name"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-soft mb-2"
                >
                  Name *
                </label>
                <input
                  id="user_name"
                  type="text"
                  name="user_name"
                  required
                  placeholder="Your name"
                  className="w-full bg-transparent border-0 border-b border-line-strong focus:border-accent text-ink py-3 text-base sm:text-lg outline-none transition-colors placeholder:text-ink-soft/60"
                />
              </div>

              <div>
                <label
                  htmlFor="user_email"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-soft mb-2"
                >
                  Email Address *
                </label>
                <input
                  id="user_email"
                  type="email"
                  name="user_email"
                  required
                  placeholder="you@company.com"
                  className="w-full bg-transparent border-0 border-b border-line-strong focus:border-accent text-ink py-3 text-base sm:text-lg outline-none transition-colors placeholder:text-ink-soft/60"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="subject"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-soft mb-2"
                >
                  Subject *
                </label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  required
                  placeholder="Software Role / Freelance Project / Collaboration"
                  className="w-full bg-transparent border-0 border-b border-line-strong focus:border-accent text-ink py-3 text-base sm:text-lg outline-none transition-colors placeholder:text-ink-soft/60"
                />
              </div>

              <div className="sm:col-span-2">
                <label
                  htmlFor="message"
                  className="block font-mono text-xs uppercase tracking-wider text-ink-soft mb-2"
                >
                  What do you have in mind? *
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows={4}
                  placeholder="Tell me about your project, timeline, or opportunity..."
                  className="w-full bg-transparent border-0 border-b border-line-strong focus:border-accent text-ink py-3 text-base sm:text-lg outline-none transition-colors resize-y min-h-[128px] placeholder:text-ink-soft/60"
                />
              </div>

              <div className="sm:col-span-2 flex flex-wrap items-center justify-between gap-4 pt-2">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="inline-flex items-center gap-4 px-7 py-4 rounded-lg bg-accent text-accent-ink font-semibold text-sm sm:text-base hover:opacity-90 disabled:opacity-50 transition-all cursor-pointer group"
                >
                  <span>{isSubmitting ? 'Sending...' : 'Send message'}</span>
                  <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>

                <div className="flex items-center gap-4 text-xs font-mono text-ink-soft">
                  <span>Fast channels:</span>
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
                      ContactData.email
                    )}&su=${encodeURIComponent('Portfolio Collaboration Inquiry')}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink hover:underline underline-offset-4"
                  >
                    <SiGmail className="text-red-400" />
                    <span>Gmail Web</span>
                  </a>
                  <a
                    href={`https://wa.me/918122129005?text=${encodeURIComponent(
                      'Hi Arjun, I visited your portfolio and would like to connect!'
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-ink hover:underline underline-offset-4"
                  >
                    <FaWhatsapp className="text-emerald-400" />
                    <span>WhatsApp</span>
                  </a>
                </div>
              </div>

              {submissionFallback && (
                <div className="sm:col-span-2 p-5 rounded-2xl border border-line bg-canvas space-y-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-ink">
                    <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
                    <span>1-Click Instant Dispatch</span>
                  </div>
                  <p className="text-xs sm:text-sm text-ink-soft leading-relaxed">
                    Direct form gateway was unavailable — your message is ready below for instant 1-click delivery:
                  </p>
                  <div className="flex flex-wrap gap-2.5 pt-1">
                    <a
                      href={submissionFallback.gmailUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 hover:bg-red-500 text-white font-semibold text-xs transition-colors"
                    >
                      <SiGmail />
                      <span>Send via Web Gmail</span>
                    </a>
                    <a
                      href={submissionFallback.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
                    >
                      <FaWhatsapp />
                      <span>Send via WhatsApp</span>
                    </a>
                    <a
                      href={submissionFallback.mailtoUrl}
                      className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-line bg-surface text-ink font-semibold text-xs hover:border-line-strong transition-colors"
                    >
                      <FaEnvelope />
                      <span>Mail Client</span>
                    </a>
                  </div>
                </div>
              )}
            </form>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
};

export default Contact;
