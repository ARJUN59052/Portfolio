import React from 'react';
import { SOCIAL_LINKS } from '../constants';
import SpiderManLogo from './SpiderManLogo';
import { Mail, MessageSquare, ArrowUp } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface FooterProps {
  isDarkMode?: boolean;
}

const Footer: React.FC<FooterProps> = ({ isDarkMode = false }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      className={`border-t py-12 transition-colors duration-500 ${
        isDarkMode
          ? 'bg-[#060911] border-white/10 text-slate-400'
          : 'bg-[#E5E1D8] border-[#0C5A44]/15 text-[#475569]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand Info */}
        <div className="flex items-center gap-3">
          <div
            className={`w-10 h-10 rounded-xl border flex items-center justify-center shadow-xs transition-colors ${
              isDarkMode
                ? 'bg-slate-900 border-white/20 text-sky-400'
                : 'bg-white border-[#0C5A44]/30 text-[#0C5A44]'
            }`}
          >
            <SpiderManLogo size={22} />
          </div>
          <div>
            <div
              className={`font-tech text-base font-bold tracking-wide transition-colors ${
                isDarkMode ? 'text-white' : 'text-[#161D26]'
              }`}
            >
              ARJUN <span className={isDarkMode ? 'text-sky-400' : 'text-[#0C5A44]'}>GS</span>
            </div>
            <div
              className={`font-mono text-[9.5px] uppercase font-semibold transition-colors ${
                isDarkMode ? 'text-slate-400' : 'text-[#64748B]'
              }`}
            >
              SOFTWARE & SYSTEMS ENGINEER
            </div>
          </div>
        </div>

        {/* Tagline */}
        <p className="text-xs font-mono text-center md:text-left font-normal max-w-md opacity-80">
          "Engineering scalable web applications, embedded IoT systems, and robust digital security."
        </p>

        {/* Socials & Back to top button */}
        <div className="flex items-center space-x-3">
          <a
            href={SOCIAL_LINKS.github}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-xs transition-all ${
              isDarkMode
                ? 'bg-slate-900 border-white/10 text-slate-300 hover:text-sky-400 hover:border-sky-400/40'
                : 'bg-white border-[#0C5A44]/20 text-[#334155] hover:text-[#0C5A44] hover:border-[#0C5A44]'
            }`}
            title="GitHub"
          >
            <GithubIcon className="w-4 h-4" />
          </a>

          <a
            href={SOCIAL_LINKS.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-xs transition-all ${
              isDarkMode
                ? 'bg-slate-900 border-white/10 text-slate-300 hover:text-sky-400 hover:border-sky-400/40'
                : 'bg-white border-[#0C5A44]/20 text-[#334155] hover:text-[#0C5A44] hover:border-[#0C5A44]'
            }`}
            title="LinkedIn"
          >
            <LinkedinIcon className="w-4 h-4" />
          </a>

          <a
            href={SOCIAL_LINKS.email}
            className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-xs transition-all ${
              isDarkMode
                ? 'bg-slate-900 border-white/10 text-slate-300 hover:text-sky-400 hover:border-sky-400/40'
                : 'bg-white border-[#0C5A44]/20 text-[#334155] hover:text-[#0C5A44] hover:border-[#0C5A44]'
            }`}
            title="Email"
          >
            <Mail className="w-4 h-4" />
          </a>

          <a
            href={SOCIAL_LINKS.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className={`w-9 h-9 rounded-xl border flex items-center justify-center shadow-xs transition-all ${
              isDarkMode
                ? 'bg-slate-900 border-white/10 text-slate-300 hover:text-sky-400 hover:border-sky-400/40'
                : 'bg-white border-[#0C5A44]/20 text-[#334155] hover:text-[#0C5A44] hover:border-[#0C5A44]'
            }`}
            title="WhatsApp"
          >
            <MessageSquare className="w-4 h-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            className={`w-10 h-10 rounded-xl transition-all flex items-center justify-center ml-2 cursor-pointer shadow-sm group ${
              isDarkMode
                ? 'bg-sky-500 text-white hover:bg-sky-400 shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                : 'bg-[#0C5A44] text-white hover:bg-[#084030]'
            }`}
            aria-label="Back to top"
            title="Back to Top"
          >
            <ArrowUp className="w-4 h-4 text-white group-hover:-translate-y-0.5 transition-transform" />
          </button>
        </div>

      </div>
    </footer>
  );
};

export default Footer;
