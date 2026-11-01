import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, FileText } from 'lucide-react';
import SpiderManLogo from './SpiderManLogo';

interface NavbarProps {
  isDarkMode?: boolean;
}

const Navbar: React.FC<NavbarProps> = ({ isDarkMode = false }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'about', 'experience', 'skills', 'projects', 'services', 'certifications', 'contact'];
      const current = sections.find((section) => {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          return rect.top <= 160 && rect.bottom >= 160;
        }
        return false;
      });

      if (current) {
        setActiveSection(current);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'HOME', href: '#home', id: 'home' },
    { name: 'ABOUT', href: '#about', id: 'about' },
    { name: 'EXPERIENCE', href: '#experience', id: 'experience' },
    { name: 'SKILLS', href: '#skills', id: 'skills' },
    { name: 'PROJECTS', href: '#projects', id: 'projects' },
    { name: 'SERVICES', href: '#services', id: 'services' },
    { name: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const id = href.replace('#', '');
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const targetPosition = id === 'home' ? 0 : elementPosition - navOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
      window.history.pushState(null, '', href);
      setActiveSection(id);
    }
  };

  return (
    <header className="fixed top-3 sm:top-4 inset-x-0 z-50 px-3 sm:px-6 pointer-events-none select-none transition-colors duration-500">
      <div
        className="max-w-7xl mx-auto flex items-center justify-between pointer-events-auto"
      >
        
        {/* Left: Script Signature Logo + Spider-Man Badge */}
        <a
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
          className="flex items-center gap-2 sm:gap-2.5 group focus:outline-none"
          title="Arjun GS - Software & Systems Engineer"
        >
          <div
            className={`w-8 h-8 sm:w-9 sm:h-9 rounded-full border flex items-center justify-center shadow-sm group-hover:scale-105 transition-all ${
              isDarkMode
                ? 'bg-slate-900 border-white/20 text-sky-400 group-hover:border-sky-400'
                : 'bg-white border-[#0C5A44]/25 text-[#0C5A44] group-hover:border-[#0C5A44]'
            }`}
          >
            <SpiderManLogo size={18} />
          </div>
          <span
            className={`font-script text-3xl sm:text-4xl font-bold tracking-normal leading-none pt-1 transition-colors ${
              isDarkMode
                ? 'text-white group-hover:text-sky-400'
                : 'text-[#161D26] group-hover:text-[#0C5A44]'
            }`}
          >
            Arjun
          </span>
        </a>

        {/* Center: Signature Floating Capsule Navbar */}
        <nav
          className={`hidden lg:flex items-center rounded-full px-2 py-1 transition-all duration-500 ${
            isDarkMode
              ? 'bg-slate-900/90 backdrop-blur-xl border border-white/15 shadow-[0_10px_35px_rgba(0,0,0,0.7)] text-slate-300'
              : 'bg-white/95 backdrop-blur-md border border-[#0C5A44]/15 shadow-[0_10px_35px_rgba(0,0,0,0.08),0_2px_8px_rgba(0,0,0,0.04)] text-[#475569]'
          }`}
        >
          {navLinks.map((item) => {
            const isActive = activeSection === item.id;
            const isHovered = hoveredNav === item.id;

            return (
              <a
                key={item.name}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                onMouseEnter={() => setHoveredNav(item.id)}
                onMouseLeave={() => setHoveredNav(null)}
                className={`relative px-3.5 py-1.5 text-xs font-mono font-bold tracking-wider uppercase transition-colors duration-200 z-10 ${
                  isActive || isHovered
                    ? isDarkMode
                      ? 'text-white'
                      : 'text-[#0C5A44]'
                    : isDarkMode
                    ? 'text-slate-400'
                    : 'text-[#475569]'
                }`}
              >
                {item.name}

                {/* Animated Pill Indicator */}
                {isActive && (
                  <motion.div
                    layoutId="unifiedActiveNavPill"
                    className={`absolute inset-0 rounded-full -z-10 shadow-xs border ${
                      isDarkMode
                        ? 'bg-slate-800 border-sky-400/40 text-sky-300'
                        : 'bg-[#E6F0EB] border-[#0C5A44]/20'
                    }`}
                    transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: Availability Badge + Resume Button */}
        <div className="flex items-center gap-2 sm:gap-3">
          <div
            className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-full text-[11px] font-mono font-bold shadow-sm backdrop-blur-md transition-colors ${
              isDarkMode
                ? 'bg-slate-900/90 border border-emerald-500/40 text-emerald-400'
                : 'bg-white/90 border border-[#0C5A44]/25 text-[#0C5A44]'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full animate-ping ${
                isDarkMode ? 'bg-emerald-400' : 'bg-[#0C5A44]'
              }`}
            />
            <span className="uppercase tracking-wider">OPEN TO ROLES</span>
          </div>

          <a
            href="/Arjun_GS_Resume.pdf"
            download="Arjun_GS_Resume.pdf"
            className={`px-4 py-2 rounded-full font-mono text-xs uppercase font-bold tracking-wider flex items-center gap-1.5 shadow-sm transition-all ${
              isDarkMode
                ? 'bg-sky-500 hover:bg-sky-400 text-white shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                : 'btn-primary'
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">RESUME</span>
          </a>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen(!isOpen)}
            className={`lg:hidden p-2 rounded-full border shadow-sm transition-colors ${
              isDarkMode
                ? 'bg-slate-900 border-white/20 text-white hover:bg-slate-800'
                : 'bg-white border-[#0C5A44]/20 text-[#161D26] hover:bg-[#F4F1EA]'
            }`}
            aria-label="Toggle Navigation"
          >
            {isOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>

      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div
          className={`lg:hidden mt-2 max-w-sm mx-auto rounded-3xl border backdrop-blur-2xl p-5 shadow-2xl pointer-events-auto transition-colors ${
            isDarkMode
              ? 'bg-slate-900/98 border-white/20 text-white'
              : 'bg-white/98 border-[#0C5A44]/20 text-[#161D26]'
          }`}
        >
          <div className="flex flex-col space-y-2">
            <div
              className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold flex items-center justify-center gap-2 mb-2 ${
                isDarkMode
                  ? 'bg-emerald-950/60 border border-emerald-500/40 text-emerald-300'
                  : 'bg-[#E6F0EB] border border-[#0C5A44]/25 text-[#0C5A44]'
              }`}
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span>
              <span>AVAILABLE FOR FULL-TIME HIRE</span>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={(e) => {
                  handleNavClick(e, link.href);
                  setIsOpen(false);
                }}
                className={`text-sm font-mono tracking-wider uppercase py-2 px-3 rounded-xl transition-colors ${
                  activeSection === link.id
                    ? isDarkMode
                      ? 'bg-slate-800 text-sky-400 font-bold'
                      : 'bg-[#E6F0EB] text-[#0C5A44] font-bold'
                    : isDarkMode
                    ? 'text-slate-300 hover:text-sky-400 hover:bg-slate-800/60'
                    : 'text-[#334155] hover:text-[#0C5A44] hover:bg-[#F8F6F2]'
                }`}
              >
                {link.name}
              </a>
            ))}

            <div className="pt-2">
              <a
                href="/Arjun_GS_Resume.pdf"
                download="Arjun_GS_Resume.pdf"
                onClick={() => setIsOpen(false)}
                className={`w-full text-center py-2.5 rounded-xl font-mono text-xs uppercase font-bold tracking-wider flex items-center justify-center gap-2 ${
                  isDarkMode
                    ? 'bg-sky-500 hover:bg-sky-400 text-white shadow-[0_0_15px_rgba(56,189,248,0.4)]'
                    : 'btn-primary'
                }`}
              >
                <FileText className="w-4 h-4" />
                <span>DOWNLOAD RESUME PDF</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
