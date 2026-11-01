import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface PageSlideTransitionProps {
  isDarkMode?: boolean;
}

const SECTIONS = [
  { id: 'home', label: 'Home', num: '01' },
  { id: 'about', label: 'About', num: '02' },
  { id: 'experience', label: 'Experience', num: '03' },
  { id: 'skills', label: 'Skills', num: '04' },
  { id: 'projects', label: 'Projects', num: '05' },
  { id: 'services', label: 'Services', num: '06' },
  { id: 'contact', label: 'Contact', num: '07' },
];

export const PageSlideTransition: React.FC<PageSlideTransitionProps> = ({ isDarkMode = false }) => {
  const [activeSection, setActiveSection] = useState('home');
  const [hoveredSection, setHoveredSection] = useState<string | null>(null);

  // Global scroll progress
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 32,
    restDelta: 0.001,
  });

  // Track active section as user scrolls
  useEffect(() => {
    const handleScroll = () => {
      const scrollPos = window.scrollY + 200;
      for (let i = SECTIONS.length - 1; i >= 0; i--) {
        const sec = document.getElementById(SECTIONS[i].id);
        if (sec && sec.offsetTop <= scrollPos) {
          setActiveSection(SECTIONS[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const navOffset = 70;
      const elementPosition = element.getBoundingClientRect().top + window.pageYOffset;
      const targetPosition = id === 'home' ? 0 : elementPosition - navOffset;

      window.scrollTo({
        top: targetPosition,
        behavior: 'smooth',
      });
      setActiveSection(id);
      window.history.pushState(null, '', `#${id}`);
    }
  };

  return (
    <>
      {/* 1. Cinematic Global Reading / Page Slide Progress Bar */}
      <motion.div
        className="fixed top-0 left-0 right-0 h-[2.5px] z-[99999] origin-left pointer-events-none"
        style={{
          scaleX,
          background: isDarkMode
            ? 'linear-gradient(90deg, #38BDF8 0%, #818CF8 60%, #FF1744 100%)'
            : 'linear-gradient(90deg, #0C5A44 0%, #10B981 70%, #059669 100%)',
          boxShadow: isDarkMode
            ? '0 0 10px rgba(56, 189, 248, 0.6)'
            : '0 0 10px rgba(12, 90, 68, 0.35)',
        }}
      />

      {/* 2. Floating Vertical Page Slider Dots (Right Edge) */}
      <nav
        aria-label="Page Slide Navigation"
        className="fixed right-3 sm:right-5 top-1/2 -translate-y-1/2 z-40 hidden md:flex flex-col items-end gap-2.5 pointer-events-auto select-none"
      >
        <div
          className={`flex flex-col items-center gap-2 p-1.5 rounded-full backdrop-blur-xl border shadow-lg transition-colors duration-500 ${
            isDarkMode
              ? 'bg-slate-900/80 border-white/10 shadow-black/60'
              : 'bg-white/85 border-[#0C5A44]/15 shadow-emerald-950/10'
          }`}
        >
          {SECTIONS.map((sec) => {
            const isActive = activeSection === sec.id;
            const isHovered = hoveredSection === sec.id;

            return (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                onMouseEnter={() => setHoveredSection(sec.id)}
                onMouseLeave={() => setHoveredSection(null)}
                className="relative group p-1 flex items-center justify-center cursor-pointer transition-transform hover:scale-110 focus:outline-none"
                title={`Slide to ${sec.label}`}
              >
                {/* Floating Tooltip Label */}
                {(isHovered || isActive) && (
                  <motion.div
                    initial={{ opacity: 0, x: 8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 8 }}
                    className={`absolute right-7 px-2.5 py-1 rounded-md text-[10px] font-mono font-bold uppercase tracking-wider whitespace-nowrap shadow-md pointer-events-none ${
                      isDarkMode
                        ? 'bg-slate-900/95 text-sky-300 border border-white/15'
                        : 'bg-white/95 text-[#0C5A44] border border-[#0C5A44]/20'
                    }`}
                  >
                    <span className="opacity-50 mr-1.5">{sec.num}</span>
                    <span>{sec.label}</span>
                  </motion.div>
                )}

                {/* Dot / Pill Indicator */}
                <div
                  className={`rounded-full transition-all duration-300 ${
                    isActive
                      ? isDarkMode
                        ? 'w-2.5 h-6 bg-gradient-to-b from-sky-400 to-[#FF1744] shadow-[0_0_8px_rgba(56,189,248,0.8)]'
                        : 'w-2.5 h-6 bg-[#0C5A44] shadow-[0_0_8px_rgba(12,90,68,0.5)]'
                      : isDarkMode
                      ? 'w-2 h-2 bg-slate-600 hover:bg-slate-400'
                      : 'w-2 h-2 bg-slate-300 hover:bg-[#0C5A44]/60'
                  }`}
                />
              </button>
            );
          })}
        </div>
      </nav>
    </>
  );
};

export default PageSlideTransition;

