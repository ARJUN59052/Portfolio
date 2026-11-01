import React, { useState } from 'react';
import { PERSONAL_INFO, SOCIAL_LINKS } from '../constants';
import HeroAiCoreVisualization from './HeroAiCoreVisualization';
import SpiderManLogo from './SpiderManLogo';
import CreativeMotionHero from './CreativeMotionHero';
import { Mail, MessageSquare, ArrowRight, Download, MapPin, GraduationCap, Sparkles, Terminal } from 'lucide-react';
import { GithubIcon, LinkedinIcon } from './SocialIcons';

interface HeroProps {
  isDarkMode?: boolean;
}

const Hero: React.FC<HeroProps> = ({ isDarkMode = false }) => {
  const [heroMode, setHeroMode] = useState<'creative' | 'neural'>('creative');

  if (heroMode === 'creative') {
    return (
      <CreativeMotionHero
        onToggleView={() => setHeroMode('neural')}
        showToggle={true}
        isDarkMode={isDarkMode}
      />
    );
  }

  return (
    <div className="relative min-h-[92vh] flex flex-col justify-center px-4 sm:px-6 pt-24 pb-12 overflow-hidden">
      
      {/* Ambient Radial Lighting Glows */}
      <div className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-sky-500/10 rounded-full blur-[140px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-[#FF1744]/10 rounded-full blur-[140px] pointer-events-none" />

      {/* Mode Switcher Pill */}
      <div className="max-w-7xl w-full mx-auto mb-6 flex justify-end z-20">
        <button
          type="button"
          onClick={() => setHeroMode('creative')}
          className="px-4 py-2 rounded-full bg-slate-900/90 border border-sky-400 text-sky-300 text-xs font-mono flex items-center gap-2 hover:bg-sky-500 hover:text-white transition-all shadow-[0_0_15px_rgba(56,189,248,0.3)] cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-sky-400" />
          <span>VIEW EDITORIAL HERO (REFERENCE SPEC)</span>
        </button>
      </div>

      <div className="max-w-7xl w-full mx-auto relative z-10 my-auto">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center w-full">
          
          {/* Left Column: Headline, Bio, Verification Badges, CTAs, Socials */}
          <div className="lg:col-span-7 flex flex-col items-center lg:items-start text-center lg:text-left order-1">
            
            {/* System Status Eyebrow Badge with Spider-Man Logo */}
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-slate-900/90 border border-[#FF1744]/40 text-xs font-mono mb-6 shadow-[0_0_15px_rgba(255,23,68,0.25)]">
              <SpiderManLogo size={18} />
              <span className="text-white font-semibold tracking-wider uppercase text-[11px]">
                SOFTWARE & SYSTEMS ENGINEERING • EMBEDDED IOT & FULL-STACK
              </span>
            </div>

            {/* Display Name */}
            <h1 className="font-tech text-5xl sm:text-7xl lg:text-8xl font-black text-white tracking-tight uppercase leading-none mb-3">
              ARJUN <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#FF1744] to-sky-400">GS</span>
            </h1>

            {/* Roles Subtitle */}
            <div className="font-tech text-lg sm:text-2xl font-bold text-sky-400 tracking-wide uppercase mb-6 flex items-center gap-2.5 justify-center lg:justify-start">
              <span>SOFTWARE & SYSTEMS ENGINEER</span>
            </div>

            {/* Bio Description */}
            <p className="text-slate-300 text-base sm:text-lg mb-8 max-w-2xl leading-relaxed font-normal">
              Computer Science Engineering graduate with hands-on experience in full-stack web development, backend API architecture, embedded IoT systems, cybersecurity, and data analysis.
            </p>

            {/* Resume Info Verification Pills */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 mb-8">
              <div className="badge-pill px-3.5 py-1.5 rounded-xl text-xs font-mono flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-sky-400" />
                <span className="text-slate-200">{PERSONAL_INFO.location}</span>
              </div>
              <div className="px-3.5 py-1.5 rounded-xl text-xs font-mono flex items-center gap-2 bg-emerald-950/40 border border-emerald-500/30 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.2)]">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
                <span className="font-semibold">{PERSONAL_INFO.availability}</span>
              </div>
              <div className="badge-pill px-3.5 py-1.5 rounded-xl text-xs font-mono flex items-center gap-2">
                <GraduationCap className="w-3.5 h-3.5 text-indigo-400" />
                <span className="text-slate-200">{PERSONAL_INFO.educationPill}</span>
              </div>
            </div>

            {/* Primary Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 mb-8 w-full sm:w-auto">
              <a
                href="#projects"
                className="w-full sm:w-auto px-8 py-3.5 btn-primary rounded-xl font-tech text-sm font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2.5"
              >
                <span>EXPLORE PROJECTS</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="/Arjun_GS_Resume.pdf"
                download="Arjun_GS_Resume.pdf"
                className="w-full sm:w-auto px-8 py-3.5 btn-secondary rounded-xl font-tech text-sm font-bold uppercase tracking-wider text-center flex items-center justify-center gap-2.5"
              >
                <Download className="w-4 h-4 text-sky-400" />
                <span>DOWNLOAD RESUME</span>
              </a>
            </div>

            {/* Social Network Connections */}
            <div className="flex items-center justify-center lg:justify-start space-x-3.5">
              <span className="text-xs uppercase tracking-widest font-mono text-slate-400 mr-1">CONNECT:</span>
              
              <a
                href={SOCIAL_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 hover:scale-105 transition-all shadow-sm"
                title="GitHub Profile"
              >
                <GithubIcon className="w-5 h-5" />
              </a>

              <a
                href={SOCIAL_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 hover:scale-105 transition-all shadow-sm"
                title="LinkedIn Profile"
              >
                <LinkedinIcon className="w-5 h-5" />
              </a>

              <a
                href={SOCIAL_LINKS.email}
                className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 hover:scale-105 transition-all shadow-sm"
                title="Direct Email"
              >
                <Mail className="w-5 h-5" />
              </a>

              <a
                href={SOCIAL_LINKS.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center text-slate-300 hover:text-sky-400 hover:border-sky-400/50 hover:scale-105 transition-all shadow-sm"
                title="WhatsApp Direct Link"
              >
                <MessageSquare className="w-5 h-5" />
              </a>
            </div>

          </div>

          {/* Right Column: Interactive Neural AI Core Visualization */}
          <div className="lg:col-span-5 flex items-center justify-center order-2 py-4">
            <HeroAiCoreVisualization />
          </div>

        </div>
      </div>
    </div>
  );
};

export default Hero;
