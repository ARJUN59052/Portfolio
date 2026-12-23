import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Download } from 'lucide-react';
import ProfileData from '../data/profile';
import { EDITORIAL_EASE } from './motion/MotionPrimitives';

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Freelance', href: '#services' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [isScrolled, setIsScrolled] = useState(false);
  const clickLockUntilRef = useRef<number>(0);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);

      // Keep clicked link highlighted while smooth-scrolling to it
      if (Date.now() < clickLockUntilRef.current) {
        return;
      }

      const sections = NAV_LINKS.map((link) => {
        const id = link.href.slice(1);
        const el = document.getElementById(id);
        if (!el) return null;
        const rect = el.getBoundingClientRect();
        return { id, top: rect.top, bottom: rect.bottom };
      })
        .filter((s): s is { id: string; top: number; bottom: number } => s !== null)
        .sort((a, b) => a.top - b.top);

      // Highlight Contact when scrolled to the bottom of the page
      const atBottom =
        window.innerHeight + y >= document.documentElement.scrollHeight - 40;
      if (atBottom && sections.length > 0) {
        setActiveSection(sections[sections.length - 1].id);
        return;
      }

      const triggerLine = 150;
      let current = '';
      for (const sec of sections) {
        if (sec.top <= triggerLine && sec.bottom > 80) {
          current = sec.id;
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToElement = (target: HTMLElement) => {
    if (window.__lenis) {
      window.__lenis.scrollTo(target, { offset: -72, duration: 1.0 });
    } else {
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  };

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMenuOpen(false);
    const id = href.slice(1);
    clickLockUntilRef.current = Date.now() + 1050;
    setActiveSection(id);

    if (location.pathname !== '/') {
      navigate('/');
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) scrollToElement(el);
      }, 120);
      return;
    }

    const target = document.getElementById(id);
    if (target) {
      scrollToElement(target);
    }
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        isScrolled
          ? 'bg-[#031022]/85 backdrop-blur-sm border-b border-white/20'
          : 'bg-[#020B18]/45 border-b border-white/10'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 sm:h-[72px] flex items-center justify-between gap-4">
        {/* Left: Prominent Brand Name */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            setActiveSection('');
            if (location.pathname !== '/') {
              navigate('/');
              return;
            }
            if (window.__lenis) {
              window.__lenis.scrollTo(0, { duration: 1.0 });
            } else {
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
          className="text-xl sm:text-2xl font-extrabold tracking-tight text-white text-crisp hover:text-sky-200 transition-colors"
        >
          {ProfileData.name}
        </a>

        {/* Center/Right: Desktop & Tablet Navigation Links with Sliding Active Indicator */}
        <nav className="hidden md:flex items-center gap-4 lg:gap-7" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => {
            const id = link.href.slice(1);
            const isActive = activeSection === id;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handleLinkClick(e, link.href)}
                className={`relative py-1.5 text-sm font-semibold transition-colors duration-200 text-crisp ${
                  isActive ? 'text-sky-300' : 'text-white hover:text-sky-200'
                }`}
              >
                <span>{link.label}</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-active-indicator"
                    transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
                    className="absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-sky-400"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: CV Download + Status Pill + Mobile Toggle */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          <motion.a
            href={ProfileData.cv}
            download="Arjun_GS_CV.pdf"
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white text-xs font-semibold hover:bg-white/15 hover:border-sky-300/50 hover:text-sky-200 transition-colors"
          >
            <Download className="w-3.5 h-3.5 text-sky-300" />
            <span>CV</span>
          </motion.a>

          <motion.a
            href="#contact"
            onClick={(e) => handleLinkClick(e, '#contact')}
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
            className="hidden lg:inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#041225]/75 border border-sky-300/40 text-sky-100 text-xs font-semibold hover:bg-sky-400/20 hover:border-sky-300/60 transition-colors"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-400" />
            </span>
            <span>Available for Hire &amp; Freelance</span>
          </motion.a>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setIsMenuOpen((prev) => !prev)}
            className="md:hidden p-2 rounded-lg border border-white/20 bg-[#041225]/55 text-white hover:bg-white/10 transition-colors"
            aria-label="Toggle Menu"
            aria-expanded={isMenuOpen}
          >
            {isMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </motion.button>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: EDITORIAL_EASE }}
            className="md:hidden border-t border-white/15 bg-[#031022]/95 px-4 py-4 space-y-1.5"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.href.slice(1);
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={(e) => handleLinkClick(e, link.href)}
                  className={`block px-3.5 py-3 rounded-lg text-sm font-semibold transition-colors ${
                    isActive
                      ? 'bg-sky-400/20 text-sky-200'
                      : 'text-white hover:bg-white/10 hover:text-sky-200'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
            <a
              href={ProfileData.cv}
              download="Arjun_GS_CV.pdf"
              onClick={() => setIsMenuOpen(false)}
              className="mt-2 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-white/10 border border-white/20 text-white text-xs font-semibold"
            >
              <Download className="w-3.5 h-3.5 text-sky-300" />
              <span>Download CV</span>
            </a>
            <a
              href="#contact"
              onClick={(e) => handleLinkClick(e, '#contact')}
              className="mt-2 flex items-center justify-center gap-2 px-3.5 py-2.5 rounded-lg bg-sky-400/15 border border-sky-300/30 text-sky-200 text-xs font-medium"
            >
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Available for Hire &amp; Freelance</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;
