import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MessageSquare, Send, CheckCircle2, ArrowUpRight, Download } from 'lucide-react';
import { PERSONAL_INFO } from '../constants';
import { GithubIcon, LinkedinIcon } from './SocialIcons';
import { EASE_OUT_EXPO } from '../src/components/motion';

const INQUIRY_TYPES = ['Full-Time Role', 'Freelance Project', 'Collaboration'] as const;

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    inquiryType: 'Full-Time Role',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({
        name: '',
        email: '',
        inquiryType: 'Full-Time Role',
        message: '',
      });
    }, 600);
  };

  return (
    <section id="contact" className="py-14 sm:py-20 lg:py-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-start">
          {/* Left Column: Intro & Clickable Contact Cards */}
          <div className="lg:col-span-5">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-sky-200 bg-[#041225]/70 border border-sky-300/40 px-3 py-1 rounded-full mb-3">
              Contact
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-4 text-crisp">
              Let&apos;s Build Something Together
            </h2>
            <p className="font-inter text-base text-white leading-relaxed mb-8 text-crisp">
              Open to full-time Software/Systems Engineer roles and select freelance web or IoT projects.
            </p>

            {/* Clickable Contact Cards */}
            <div className="space-y-3.5 mb-7">
              <motion.a
                href={`mailto:${PERSONAL_INFO.email}`}
                whileTap={{ scale: 0.99 }}
                transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl bg-[#031022]/80 border border-white/25 hover:border-sky-300/60 transition-all group shadow-lg"
              >
                <div className="flex items-center gap-3 sm:gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center text-sky-300 shrink-0">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div className="min-w-0">
                    <div className="font-mono text-[11px] uppercase text-sky-200">Email</div>
                    <div className="text-xs sm:text-sm font-semibold text-white group-hover:text-sky-300 transition-colors break-all sm:break-normal">
                      {PERSONAL_INFO.email}
                    </div>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-slate-200 group-hover:text-sky-300 group-hover:translate-x-[3px] transition-all duration-200 shrink-0" />
              </motion.a>

              <div className="p-4 rounded-2xl bg-[#031022]/80 border border-white/25 hover:border-sky-300/60 transition-colors flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 shadow-lg">
                <a
                  href={`tel:${PERSONAL_INFO.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3.5 group"
                >
                  <div className="w-10 h-10 rounded-xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center text-sky-300">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase text-sky-200">Phone / WhatsApp</div>
                    <div className="text-sm font-semibold text-white group-hover:text-sky-300 transition-colors">
                      {PERSONAL_INFO.phone}
                    </div>
                  </div>
                </a>

                <motion.a
                  href={PERSONAL_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  whileTap={{ scale: 0.98 }}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-400/15 border border-sky-300/30 text-sky-200 text-xs font-semibold hover:bg-sky-400/25 transition-colors"
                >
                  <MessageSquare className="w-3.5 h-3.5" />
                  <span>WhatsApp</span>
                </motion.a>
              </div>
            </div>

            {/* LinkedIn, GitHub & CV Buttons */}
            <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center gap-2.5 sm:gap-3">
              <motion.a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-[#031022]/80 border border-white/25 text-xs sm:text-sm font-medium text-white hover:border-sky-300/60 hover:text-sky-300 transition-colors"
                aria-label="LinkedIn Profile"
              >
                <LinkedinIcon className="w-4 h-4 shrink-0" />
                <span>LinkedIn</span>
              </motion.a>
              <motion.a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-[#031022]/80 border border-white/25 text-xs sm:text-sm font-medium text-white hover:border-sky-300/60 hover:text-sky-300 transition-colors"
                aria-label="GitHub Profile"
              >
                <GithubIcon className="w-4 h-4 shrink-0" />
                <span>GitHub</span>
              </motion.a>
              <motion.a
                href={PERSONAL_INFO.cvUrl}
                download="Arjun_GS_CV.pdf"
                whileTap={{ scale: 0.98 }}
                className="inline-flex items-center justify-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2.5 rounded-xl bg-sky-400/20 border border-sky-300/40 text-xs sm:text-sm font-semibold text-sky-100 hover:bg-sky-400/30 hover:border-sky-300/60 transition-colors"
                aria-label="Download CV PDF"
              >
                <Download className="w-4 h-4 shrink-0" />
                <span>CV</span>
              </motion.a>
            </div>
          </div>

          {/* Right Column: Clean Ocean Glass Contact Form */}
          <div className="lg:col-span-7 bg-[#031022]/80 border border-white/25 rounded-2xl p-5 sm:p-8 shadow-xl">
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: EASE_OUT_EXPO }}
                className="py-12 text-center space-y-4"
              >
                <div className="w-12 h-12 rounded-full bg-emerald-400/15 border border-emerald-400/35 text-emerald-300 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-white">Message Sent Successfully</h3>
                <p className="font-inter text-sm text-white max-w-md mx-auto">
                  Thanks for reaching out! I&apos;ve received your inquiry and will reply to you shortly.
                </p>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSubmitted(false)}
                  className="inline-flex items-center px-4 py-2 rounded-lg bg-sky-400/15 border border-sky-300/30 text-sky-200 text-xs font-semibold hover:bg-sky-400/25 transition-colors cursor-pointer"
                >
                  Send Another Message
                </motion.button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-xs font-mono font-semibold text-sky-200 uppercase mb-2">
                      Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.08] border border-white/20 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-sky-400 focus:bg-white/[0.12] transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-xs font-mono font-semibold text-sky-200 uppercase mb-2">
                      Email
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-xl bg-white/[0.08] border border-white/20 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-sky-400 focus:bg-white/[0.12] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label htmlFor="contact-inquiry" className="block text-xs font-mono font-semibold text-sky-200 uppercase mb-2">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-inquiry"
                    value={formData.inquiryType}
                    onChange={(e) => setFormData({ ...formData, inquiryType: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.08] border border-white/20 text-sm text-white focus:outline-none focus:border-sky-400 transition-colors"
                  >
                    {INQUIRY_TYPES.map((type) => (
                      <option key={type} value={type} className="bg-[#041225] text-white">
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-xs font-mono font-semibold text-sky-200 uppercase mb-2">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell me about your role, project timeline, or idea..."
                    className="w-full px-4 py-2.5 rounded-xl bg-white/[0.08] border border-white/20 text-sm text-white placeholder:text-slate-300 focus:outline-none focus:border-sky-400 focus:bg-white/[0.12] transition-colors resize-none"
                  />
                </div>

                <motion.button
                  type="submit"
                  disabled={isSubmitting}
                  whileTap={{ scale: 0.98 }}
                  transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
                  className="group w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-sky-400 text-slate-950 text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(56,189,248,0.45)] hover:bg-sky-300 transition-colors disabled:opacity-60 cursor-pointer"
                >
                  <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
                  <span>{isSubmitting ? 'Sending...' : 'Send Message'}</span>
                </motion.button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
