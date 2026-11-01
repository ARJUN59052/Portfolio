import React, { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';
import SpiderManLogo from './SpiderManLogo';
import { Mail, Phone, MapPin, Send, MessageSquare, CheckCircle } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;
    
    setIsSubmitting(true);

    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSubmitted(false), 6000);
    }, 1000);
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="relative text-center mb-16 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0C5A44]/30 text-xs font-mono text-[#0C5A44] mb-3 shadow-sm">
          <SpiderManLogo size={16} />
          <span className="tracking-wider uppercase font-bold text-[#0C5A44]">DIRECT COMMUNICATION HUB</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-[#161D26] tracking-tight mb-4 uppercase">
          Let's Build Something Intelligent
        </h2>
        <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base font-normal">
          Open to full-time Software & Systems Engineering roles, Edge compute deployments, full-stack development, and technical consulting.
        </p>
        <div className="w-20 h-1 bg-[#0C5A44] mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        
        {/* Left Column: Direct Contact Info Cards */}
        <div className="lg:col-span-5 tech-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <h3 className="font-tech text-2xl font-bold text-[#161D26] mb-2">
              CONNECT DIRECTLY
            </h3>
            <p className="text-[#475569] text-xs sm:text-sm font-normal mb-8">
              Available for immediate interviews, technical discussions, and full-time engineering positions.
            </p>

            <div className="space-y-4 mb-8">
              {/* Email */}
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#0C5A44]/18 hover:border-[#0C5A44] hover:shadow-sm transition-all flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EB] border border-[#0C5A44]/25 flex items-center justify-center text-[#0C5A44] group-hover:scale-105 transition-transform shadow-xs">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#64748B] font-bold uppercase block">DIRECT EMAIL</span>
                  <span className="text-sm font-mono text-[#161D26] group-hover:text-[#0C5A44] transition-colors font-semibold">
                    {PERSONAL_INFO.email}
                  </span>
                </div>
              </a>

              {/* Phone */}
              <a
                href={`tel:${PERSONAL_INFO.phone}`}
                className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#0C5A44]/18 hover:border-[#0C5A44] hover:shadow-sm transition-all flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EB] border border-[#0C5A44]/25 flex items-center justify-center text-[#0C5A44] group-hover:scale-105 transition-transform shadow-xs">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#64748B] font-bold uppercase block">TELEPHONE</span>
                  <span className="text-sm font-mono text-[#161D26] group-hover:text-[#0C5A44] transition-colors font-semibold">
                    {PERSONAL_INFO.phone}
                  </span>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#0C5A44]/18 hover:border-[#0C5A44] hover:shadow-sm transition-all flex items-center gap-4 group"
              >
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EB] border border-[#0C5A44]/25 flex items-center justify-center text-[#0C5A44] group-hover:scale-105 transition-transform shadow-xs">
                  <MessageSquare className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#64748B] font-bold uppercase block">WHATSAPP CHAT</span>
                  <span className="text-sm font-mono text-[#161D26] group-hover:text-[#0C5A44] transition-colors font-semibold">
                    Chat on WhatsApp
                  </span>
                </div>
              </a>

              {/* Location */}
              <div className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#0C5A44]/18 flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EB] border border-[#0C5A44]/25 flex items-center justify-center text-[#0C5A44] shadow-xs">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-[10px] font-mono text-[#64748B] font-bold uppercase block">CURRENT LOCATION</span>
                  <span className="text-sm font-mono text-[#161D26] font-semibold">
                    {PERSONAL_INFO.location}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#0C5A44]/15 flex items-center justify-between text-xs font-mono text-[#64748B]">
            <span>AVAILABILITY</span>
            <span className="text-[#0C5A44] font-bold">{PERSONAL_INFO.availability}</span>
          </div>
        </div>

        {/* Right Column: Clean Interactive Contact Form */}
        <div className="lg:col-span-7 tech-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-center justify-between pb-4 border-b border-[#0C5A44]/15">
              <span className="font-tech text-xl font-bold text-[#161D26] tracking-wide">
                SEND A MESSAGE
              </span>
              <span className="font-mono text-xs text-[#0C5A44] font-bold">
                FAST RESPONSE
              </span>
            </div>

            {submitted && (
              <div className="p-4 rounded-2xl bg-[#E6F0EB] border border-[#0C5A44]/30 text-[#0C5A44] text-sm flex items-center gap-3">
                <CheckCircle className="w-5 h-5 flex-shrink-0 text-[#0C5A44]" />
                <span className="font-medium">Thank you! Your message has been received. I will get back to you shortly.</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-mono text-[#334155] mb-2 font-bold">
                  YOUR NAME *
                </label>
                <input
                  type="text"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="e.g. John Doe"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F6F2] border border-[#0C5A44]/20 text-[#161D26] placeholder-[#94A3B8] focus:outline-none focus:border-[#0C5A44] focus:bg-white text-sm font-mono transition-colors"
                />
              </div>

              <div>
                <label className="block text-xs font-mono text-[#334155] mb-2 font-bold">
                  EMAIL ADDRESS *
                </label>
                <input
                  type="email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  placeholder="e.g. john@example.com"
                  className="w-full px-4 py-3 rounded-xl bg-[#F8F6F2] border border-[#0C5A44]/20 text-[#161D26] placeholder-[#94A3B8] focus:outline-none focus:border-[#0C5A44] focus:bg-white text-sm font-mono transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-mono text-[#334155] mb-2 font-bold">
                SUBJECT / TOPIC
              </label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                placeholder="e.g. Software & Systems Engineering Role"
                className="w-full px-4 py-3 rounded-xl bg-[#F8F6F2] border border-[#0C5A44]/20 text-[#161D26] placeholder-[#94A3B8] focus:outline-none focus:border-[#0C5A44] focus:bg-white text-sm font-mono transition-colors"
              />
            </div>

            <div>
              <label className="block text-xs font-mono text-[#334155] mb-2 font-bold">
                MESSAGE DETAILS *
              </label>
              <textarea
                required
                rows={4}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Share project requirements, job description, or collaboration ideas..."
                className="w-full px-4 py-3 rounded-xl bg-[#F8F6F2] border border-[#0C5A44]/20 text-[#161D26] placeholder-[#94A3B8] focus:outline-none focus:border-[#0C5A44] focus:bg-white text-sm font-mono transition-colors resize-none"
              />
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full py-4 btn-primary rounded-xl font-tech text-sm font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? (
                <span>DISPATCHING MESSAGE...</span>
              ) : (
                <>
                  <span>SEND MESSAGE</span>
                  <Send className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        </div>

      </div>
    </div>
  );
};

export default Contact;
