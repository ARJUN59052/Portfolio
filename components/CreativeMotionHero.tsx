import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { SOCIAL_LINKS } from '../constants';
import { ArrowUpRight } from 'lucide-react';

interface CreativeMotionHeroProps {
  onToggleView?: () => void;
  showToggle?: boolean;
  isDarkMode?: boolean;
}

export const CreativeMotionHero: React.FC<CreativeMotionHeroProps> = ({ isDarkMode = false }) => {
  // Interactive 3D Parallax Tilt for Central Cutout (No box, pure subject movement)
  const heroRef = useRef<HTMLDivElement>(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const springConfig = { damping: 25, stiffness: 180 };
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [10, -10]), springConfig);
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-10, 10]), springConfig);
  const translateX = useSpring(useTransform(mouseX, [-0.5, 0.5], [-12, 12]), springConfig);
  const translateY = useSpring(useTransform(mouseY, [-0.5, 0.5], [-8, 8]), springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const socialLinks = [
    { label: 'GITHUB', href: SOCIAL_LINKS.github },
    { label: 'LINKEDIN', href: SOCIAL_LINKS.linkedin },
    { label: 'WHATSAPP', href: SOCIAL_LINKS.whatsapp },
    { label: 'RESUME', href: '/Arjun_GS_Resume.pdf', download: true },
  ];

  return (
    <div
      ref={heroRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`relative h-screen min-h-[600px] w-full flex flex-col justify-between overflow-hidden select-none pt-16 sm:pt-18 pb-2.5 px-4 sm:px-8 lg:px-12 transition-colors duration-700 ${
        isDarkMode
          ? 'bg-[#060810] text-[#F8FAFC]'
          : 'bg-[#EBE7DF] text-[#1E293B]'
      }`}
    >
      {/* ======================================================== */}
      {/* 1. AMBIENT BACKGROUND & TRANSLUCENT FLUID SMOKE RIBBON   */}
      {/* ======================================================== */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        {isDarkMode ? (
          <>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[650px] bg-sky-500/10 rounded-full blur-[140px]" />
            <div className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-[#FF1744]/10 rounded-full blur-[140px]" />
          </>
        ) : (
          <>
            <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-[#E1DBD0] rounded-full blur-[140px] opacity-70" />
            <div className="absolute -top-24 right-1/4 w-[450px] h-[450px] bg-[#D7E3D8] rounded-full blur-[130px] opacity-60" />
          </>
        )}

        {/* Signature Translucent Wave / Light Ribbon */}
        <svg
          className="absolute inset-0 w-full h-full pointer-events-none"
          viewBox="0 0 1440 900"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="heroWaveGrad" x1="0%" y1="50%" x2="100%" y2="50%">
              <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.0" />
              <stop offset="25%" stopColor={isDarkMode ? '#38BDF8' : '#FFFFFF'} stopOpacity={isDarkMode ? 0.35 : 0.45} />
              <stop offset="55%" stopColor={isDarkMode ? '#818CF8' : '#E3EDE6'} stopOpacity={isDarkMode ? 0.45 : 0.65} />
              <stop offset="75%" stopColor={isDarkMode ? '#38BDF8' : '#FFFFFF'} stopOpacity={isDarkMode ? 0.3 : 0.35} />
              <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.0" />
            </linearGradient>
            <filter id="softGlowHero" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="18" result="blur" />
              <feComposite in="SourceGraphic" in2="blur" operator="over" />
            </filter>
          </defs>

          {/* Ribbon Strand 1 - Wide Swirling Wave across the center */}
          <path
            d="M-100,520 C240,430 460,620 740,540 C1020,460 1220,380 1550,440"
            stroke="url(#heroWaveGrad)"
            strokeWidth="56"
            strokeLinecap="round"
            filter="url(#softGlowHero)"
            opacity={isDarkMode ? 0.6 : 0.75}
          />
          {/* Ribbon Strand 2 - Elegant fine crest */}
          <path
            d="M-50,560 C280,470 520,650 780,560 C1040,480 1260,370 1520,400"
            stroke={isDarkMode ? 'rgba(56, 189, 248, 0.45)' : 'rgba(255, 255, 255, 0.7)'}
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          {/* Ribbon Strand 3 - Upper soft atmospheric arc */}
          <path
            d="M50,380 C360,260 620,480 920,390 C1200,310 1380,340 1500,320"
            stroke="url(#heroWaveGrad)"
            strokeWidth="38"
            strokeLinecap="round"
            filter="url(#softGlowHero)"
            opacity={isDarkMode ? 0.35 : 0.4}
          />
        </svg>
      </div>

      {/* ======================================================== */}
      {/* 2. TOP RIGHT STACKED SOCIAL LINKS (Floating Absolute)    */}
      {/* ======================================================== */}
      <div className="absolute top-20 sm:top-22 right-4 sm:right-8 lg:right-12 z-20 pointer-events-auto">
        <div className="hidden sm:flex flex-col items-end space-y-1 text-[11px] font-mono font-bold tracking-wider">
          {socialLinks.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target={social.download ? undefined : '_blank'}
              rel={social.download ? undefined : 'noopener noreferrer'}
              download={social.download ? 'Arjun_GS_Resume.pdf' : undefined}
              className={`transition-colors uppercase leading-tight ${
                isDarkMode
                  ? 'text-slate-400 hover:text-sky-400'
                  : 'text-slate-600 hover:text-[#0C5A44]'
              }`}
            >
              {social.label}
            </a>
          ))}
        </div>
      </div>

      {/* ======================================================== */}
      {/* 3. HERO COMPOSITION STAGE (Scaled to fit 100vh viewport) */}
      {/* ======================================================== */}
      <div className="relative z-10 w-full max-w-[1380px] mx-auto flex-1 flex flex-col justify-center items-center py-1 sm:py-2 px-2 sm:px-4">
        
        {/* Sub-Eyebrow Headline: "HI THERE, I'M ARJUN" fully visible & unobstructed above head */}
        <div className="w-full flex justify-center text-center mb-2 sm:mb-3 z-30">
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="pointer-events-auto transform translate-x-2 sm:translate-x-3"
          >
            <h2
              className={`font-display text-xs sm:text-sm md:text-base font-bold uppercase tracking-[0.24em] ${
                isDarkMode ? 'text-sky-300' : 'text-[#1E293B]'
              }`}
            >
              HI THERE, I'M ARJUN
            </h2>
          </motion.div>
        </div>

        {/* Display Typography & Central Free-Standing Cutout Container */}
        <div className="relative w-full flex-1 flex items-center justify-between min-h-[350px] max-h-[660px]">
          
          {/* Ambient Studio Halo Glow behind Portrait */}
          <div className="absolute top-1/2 left-[calc(50%+28px)] sm:left-[calc(50%+32px)] md:left-[calc(50%+36px)] -translate-x-1/2 -translate-y-1/2 w-[340px] sm:w-[460px] md:w-[540px] lg:w-[620px] h-[340px] sm:h-[460px] md:h-[540px] lg:h-[620px] rounded-full bg-[radial-gradient(circle_at_center,rgba(255,255,255,0.88)_0%,rgba(235,231,223,0)_70%)] dark:bg-[radial-gradient(circle_at_center,rgba(56,189,248,0.14)_0%,transparent_70%)] pointer-events-none z-15" />

          {/* ==================================================== */}
          {/* LEFT COLUMN: "SOFTWARE" + "ENGINEER" STACKED         */}
          {/* ==================================================== */}
          <div className="flex flex-col items-start leading-[0.82] z-10 select-none pl-0 sm:pl-2 md:pl-4 pr-1">
            {/* SOFTWARE (Row 1) */}
            <div className="pointer-events-auto">
              <motion.h1
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-[7.2rem] xl:text-[8.6rem] 2xl:text-[9.8rem] font-black uppercase tracking-tight ${
                  isDarkMode
                    ? 'text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]'
                    : 'text-[#0C5A44] drop-shadow-[0_4px_16px_rgba(12,90,68,0.12)]'
                }`}
              >
                SOFTWARE
              </motion.h1>
            </div>

            {/* ENGINEER (Row 2) */}
            <div className="pointer-events-auto mt-1 sm:mt-1.5">
              <motion.h1
                initial={{ x: -100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-[7.2rem] xl:text-[8.6rem] 2xl:text-[9.8rem] font-black uppercase tracking-tight ${
                  isDarkMode
                    ? 'text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]'
                    : 'text-[#0C5A44] drop-shadow-[0_4px_16px_rgba(12,90,68,0.12)]'
                }`}
              >
                ENGINEER
              </motion.h1>
            </div>
          </div>

          {/* ==================================================== */}
          {/* CENTER: GROUNDED ARJUN CUTOUT PORTRAIT (NO BOX)      */}
          {/* Perfectly balanced so 'E' in SOFTWARE, 'R' in        */}
          {/* ENGINEER, and 'S' in SYSTEMS are all 100% visible    */}
          {/* ==================================================== */}
          <div
            className="absolute -bottom-10 sm:-bottom-12 md:-bottom-14 left-[calc(50%+28px)] sm:left-[calc(50%+32px)] md:left-[calc(50%+36px)] -translate-x-1/2 z-20 pointer-events-auto flex items-end justify-center h-[72vh] sm:h-[78vh] md:h-[82vh] lg:h-[86vh] max-h-[660px] w-auto aspect-[410/494]"
          >
            <motion.div
              style={{
                rotateX,
                rotateY,
                x: translateX,
                y: translateY,
                transformStyle: 'preserve-3d',
              }}
              initial={{ y: 80, opacity: 0, scale: 0.94 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{ duration: 1.0, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="w-full h-full flex items-end justify-center"
            >
              <img
                src="/arjun-portrait.png"
                alt="Arjun GS - Software & Systems Engineer"
                className="w-full h-full object-contain object-bottom drop-shadow-[0_25px_50px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:scale-[1.02]"
              />
            </motion.div>
          </div>

          {/* ==================================================== */}
          {/* RIGHT COLUMN: "SYSTEMS" + "</>" STACKED              */}
          {/* ==================================================== */}
          <div className="flex flex-col items-center leading-[0.82] z-10 select-none pr-0 sm:pr-2 md:pr-4 pl-1">
            {/* SYSTEMS (Row 1) */}
            <div className="pointer-events-auto">
              <motion.h1
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
                className={`font-display text-5xl sm:text-6xl md:text-7xl lg:text-[7.2rem] xl:text-[8.6rem] 2xl:text-[9.8rem] font-black uppercase tracking-tight ${
                  isDarkMode
                    ? 'text-white drop-shadow-[0_8px_30px_rgba(0,0,0,0.9)]'
                    : 'text-[#0C5A44] drop-shadow-[0_4px_16px_rgba(12,90,68,0.12)]'
                }`}
              >
                SYSTEMS
              </motion.h1>
            </div>

            {/* Code Symbol Glyph "</>" (Row 2, centered under SYSTEMS) */}
            <div className="pointer-events-auto mt-1 sm:mt-1.5 w-full flex justify-center">
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <span
                  className={`font-mono text-5xl sm:text-6xl md:text-7xl lg:text-[7.2rem] xl:text-[8.6rem] 2xl:text-[9.8rem] font-black tracking-tight inline-block hover:scale-105 transition-transform cursor-pointer ${
                    isDarkMode
                      ? 'text-transparent bg-clip-text bg-gradient-to-r from-sky-400 to-[#FF1744]'
                      : 'text-[#0C5A44]'
                  }`}
                  title="Interactive Software Engineering Glyph"
                >
                  &lt;/&gt;
                </span>
              </motion.div>
            </div>
          </div>

          {/* ==================================================== */}
          {/* RIGHT SIDE BIO STATEMENT (Bottom-Right below </>)    */}
          {/* ==================================================== */}
          <div className="hidden lg:block absolute right-4 lg:right-8 bottom-1 z-25 text-left max-w-[200px] pointer-events-auto">
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.9, delay: 0.45 }}
            >
              <p
                className={`font-mono text-[10px] xl:text-[10.5px] uppercase tracking-[0.16em] leading-[1.6] font-bold ${
                  isDarkMode ? 'text-slate-300' : 'text-[#2D3748]'
                }`}
              >
                I AM A SOFTWARE<br />
                & SYSTEMS<br />
                ENGINEER WITH<br />
                A STRONG FOCUS<br />
                ON EMBEDDED IOT<br />
                AND FULL-STACK<br />
                ARCHITECTURE.
              </p>
            </motion.div>
          </div>

        </div>

        {/* Mobile / Tablet Bio Snippet */}
        <div className="lg:hidden w-full text-center mt-2 px-4">
          <p
            className={`font-mono text-[10px] sm:text-[11px] uppercase tracking-widest leading-relaxed max-w-lg mx-auto font-bold ${
              isDarkMode ? 'text-slate-300' : 'text-[#334155]'
            }`}
          >
            I AM A SOFTWARE & SYSTEMS ENGINEER WITH A STRONG FOCUS ON EMBEDDED IOT AND FULL-STACK ARCHITECTURE.
          </p>
        </div>

      </div>

      {/* ======================================================== */}
      {/* 4. BOTTOM ACTION BAR & SUB-FOOTER                        */}
      {/* ======================================================== */}
      <footer
        className="relative z-30 w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 pt-2.5 pb-1 border-t border-black/10 dark:border-white/10"
      >
        
        {/* Availability Status */}
        <div className="flex items-center gap-2.5">
          <span
            className={`w-2 h-2 rounded-full animate-ping ${
              isDarkMode ? 'bg-emerald-400' : 'bg-[#0C5A44]'
            }`}
          />
          <span
            className={`font-mono text-[11px] font-bold tracking-widest uppercase ${
              isDarkMode ? 'text-emerald-400' : 'text-[#0C5A44]'
            }`}
          >
            OPEN TO SOFTWARE & SYSTEMS ENGINEERING ROLES
          </span>
        </div>

        {/* Action CTAs */}
        <div className="flex items-center gap-3">
          <a
            href="#projects"
            className={`px-5 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider flex items-center gap-2 transition-all shadow-md hover:scale-105 ${
              isDarkMode
                ? 'bg-sky-500 hover:bg-sky-400 text-white shadow-[0_0_20px_rgba(56,189,248,0.4)]'
                : 'bg-[#0C5A44] hover:bg-[#094736] text-white shadow-[#0C5A44]/25'
            }`}
          >
            <span>EXPLORE WORK</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </a>

          <a
            href="#contact"
            className={`px-5 py-2 rounded-full font-mono text-xs font-bold uppercase tracking-wider border transition-all ${
              isDarkMode
                ? 'bg-slate-900 hover:bg-slate-800 text-slate-200 border-white/20'
                : 'bg-white hover:bg-slate-100 text-[#1E293B] border-slate-300'
            }`}
          >
            <span>GET IN TOUCH</span>
          </a>
        </div>

      </footer>
    </div>
  );
};

export default CreativeMotionHero;
