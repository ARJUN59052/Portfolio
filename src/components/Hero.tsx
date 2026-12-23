import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import {
  Activity,
  ArrowRight,
  Cpu,
  Download,
  Mail,
  Server,
  ShieldCheck,
} from 'lucide-react';
import ProfileData from '../data/profile';
import { EDITORIAL_EASE } from './motion/MotionPrimitives';

const HERO_METRICS = [
  { value: '10,000+', label: 'Daily API Requests Handled' },
  { value: '99.5%', label: 'Production System Uptime' },
  { value: '30 FPS', label: 'Edge Computer Vision Rate' },
  { value: '98.8%', label: 'Biometric Auth Accuracy' },
];

interface ParsedMetric {
  target: number;
  decimals: number;
  useComma: boolean;
  suffix: string;
}

const parseMetricValue = (raw: string): ParsedMetric => {
  const match = raw.match(/^([\d,]+(?:\.\d+)?)(.*)$/);
  if (!match) return { target: 0, decimals: 0, useComma: false, suffix: raw };
  const numStr = match[1];
  const suffix = match[2] || '';
  const useComma = numStr.includes(',');
  const cleanNum = numStr.replace(/,/g, '');
  const decimals = cleanNum.includes('.') ? cleanNum.split('.')[1].length : 0;
  return {
    target: parseFloat(cleanNum),
    decimals,
    useComma,
    suffix,
  };
};

const CountUpValue: React.FC<{ value: string; active: boolean }> = ({
  value,
  active,
}) => {
  const { target, decimals, useComma, suffix } = parseMetricValue(value);
  const [display, setDisplay] = useState<string>(() =>
    decimals > 0 ? (0).toFixed(decimals) : '0'
  );

  useEffect(() => {
    if (!active) return;

    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReducedMotion) {
      setDisplay(
        useComma
          ? Math.round(target).toLocaleString('en-US')
          : target.toFixed(decimals)
      );
      return;
    }

    let rafId: number;
    const duration = 900;
    const startTime = performance.now();

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      const current = target * eased;

      if (decimals > 0) {
        setDisplay(current.toFixed(decimals));
      } else {
        const rounded = Math.round(current);
        setDisplay(useComma ? rounded.toLocaleString('en-US') : String(rounded));
      }

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, target, decimals, useComma]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
};

const METRIC_ICONS = [Activity, Server, Cpu, ShieldCheck];
const SPARKLINE_HEIGHTS = [42, 65, 52, 84, 58, 72, 46, 62, 48, 56, 38, 44];

const Hero: React.FC = () => {
  const metricsRef = useRef<HTMLDivElement | null>(null);
  const metricsInView = useInView(metricsRef, { once: true, amount: 0.2 });

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      if (window.__lenis) {
        window.__lenis.scrollTo(target, { offset: -72, duration: 1.05 });
      } else {
        const top = target.getBoundingClientRect().top + window.scrollY - 72;
        window.scrollTo({ top, behavior: 'smooth' });
      }
    }
  };

  return (
    <section
      id="hero"
      className="relative overflow-hidden bg-transparent pt-8 sm:pt-14 lg:pt-20 pb-12 sm:pb-16 lg:pb-20"
    >
      <div className="relative max-w-6xl mx-auto px-4 sm:px-6">
        {/* Split Asymmetric Hero: 7 Columns Left / 5 Columns Right */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-10 items-center">
          {/* LEFT COLUMN */}
          <div className="lg:col-span-7">
            {/* Status Badge */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0, ease: EDITORIAL_EASE }}
              className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1.5 rounded-full bg-[#041225]/75 border border-sky-300/40 text-sky-100 text-[11px] sm:text-sm font-semibold mb-4 sm:mb-5 max-w-full"
            >
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
              </span>
              <span className="leading-snug">Open to Full-Time Roles &amp; Freelance Projects</span>
            </motion.div>

            {/* Prominent Display Name */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.46, delay: 0.04, ease: EDITORIAL_EASE }}
              className="mb-3"
            >
              <h1 className="text-3xl sm:text-5xl lg:text-[4.25rem] font-extrabold tracking-tight text-white leading-none text-crisp">
                {ProfileData.name}
              </h1>
              <p className="mt-2 font-mono text-[11px] sm:text-sm font-semibold uppercase tracking-[0.14em] text-sky-300 text-crisp">
                Software &amp; Systems Engineer &amp; Freelance Developer
              </p>
            </motion.div>

            {/* Headline */}
            <motion.h2
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.08, ease: EDITORIAL_EASE }}
              className="text-xl sm:text-3xl lg:text-[2.5rem] font-bold tracking-tight text-white leading-[1.18] sm:leading-[1.15] mb-4 sm:mb-5 text-crisp"
            >
              Engineering scalable web apps, real-time dashboards &amp;{' '}
              <span className="text-sky-300">
                smart embedded systems.
              </span>
            </motion.h2>

            {/* Subheadline */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.16, ease: EDITORIAL_EASE }}
              className="font-inter text-sm sm:text-lg text-white leading-relaxed max-w-2xl mb-6 sm:mb-8 text-crisp"
            >
              Hi, I&apos;m <span className="font-semibold text-white">Arjun GS</span> — a
              Software &amp; Systems Engineer specializing in full-stack development (React,
              TypeScript, Python), IoT edge hardware, and applied AI.
            </motion.p>

            {/* CTA Row: Clean 2-col Mobile Grid / Inline Desktop */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.48, delay: 0.24, ease: EDITORIAL_EASE }}
              className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-3 sm:gap-4"
            >
              <motion.a
                href="#projects"
                onClick={(e) => scrollToSection(e, 'projects')}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="col-span-2 sm:col-span-1 group inline-flex items-center justify-center gap-2 px-5 sm:px-6 py-3 rounded-xl bg-sky-400 text-slate-950 text-sm font-semibold shadow-[0_8px_24px_-6px_rgba(56,189,248,0.5)] hover:bg-sky-300 transition-colors"
              >
                <span>View My Work</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-[3px]" />
              </motion.a>

              <motion.a
                href="#contact"
                onClick={(e) => scrollToSection(e, 'contact')}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-6 py-3 rounded-xl bg-[#041225]/75 border border-white/30 text-white text-xs sm:text-sm font-semibold hover:bg-[#041225]/90 hover:border-sky-300/60 transition-colors"
              >
                <Mail className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Hire Me</span>
              </motion.a>

              <motion.a
                href={ProfileData.cv}
                download="Arjun_GS_CV.pdf"
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                className="inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-xl bg-[#041225]/75 border border-white/30 text-xs sm:text-sm font-semibold text-white hover:border-sky-300/60 hover:text-sky-200 transition-colors"
              >
                <Download className="w-4 h-4 text-sky-300 shrink-0" />
                <span>Download CV</span>
              </motion.a>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Live System Snapshot Frosted Ocean Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.32, ease: EDITORIAL_EASE }}
            className="lg:col-span-5 relative w-full max-w-xl mx-auto lg:max-w-none pt-2 sm:pt-4 pb-2 sm:pb-4 sm:px-2"
          >
            {/* Floating Badge: Top-Right */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#041225]/70 border border-white/20 shadow-lg text-xs font-medium text-white absolute -top-1 right-0 z-20"
            >
              <span>⚡</span>
              <span>Full-Stack + IoT</span>
            </motion.div>

            {/* Floating Badge: Bottom-Left */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 5,
                delay: 0.9,
                repeat: Infinity,
                ease: 'easeInOut',
              }}
              className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#041225]/70 border border-sky-300/35 shadow-lg text-xs font-medium text-sky-200 absolute -bottom-1 left-0 z-20"
            >
              <span>✦</span>
              <span>Available for Freelance</span>
            </motion.div>

            {/* Main Live System Snapshot Card */}
            <div className="relative z-10 bg-[#031022]/80 border border-white/25 rounded-2xl shadow-[0_20px_50px_-15px_rgba(2,11,24,0.8)] overflow-hidden">
              <div className="px-4 py-3 bg-white/[0.06] border-b border-white/15 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                    <span className="w-2.5 h-2.5 rounded-full bg-white/40" />
                  </div>
                  <span className="font-mono text-xs text-white truncate">
                    arjun-gs / system-status
                  </span>
                </div>

                <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-400/20 border border-emerald-400/40 text-emerald-200 font-mono text-[11px] font-semibold shrink-0">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Online</span>
                </span>
              </div>

              <div className="p-5 space-y-3.5 font-mono">
                <div className="p-3.5 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-between gap-4">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-sky-200 mb-0.5">
                      API Latency
                    </div>
                    <div className="text-sm font-semibold text-white">
                      118ms{' '}
                      <span className="text-[11px] font-medium text-emerald-300">
                        p95 optimal
                      </span>
                    </div>
                  </div>
                  <div className="flex items-end gap-1 h-7 shrink-0" aria-hidden="true">
                    {SPARKLINE_HEIGHTS.map((height, idx) => (
                      <span
                        key={idx}
                        className={`w-1 rounded-full ${
                          idx >= 9 ? 'bg-sky-400' : 'bg-sky-300/45'
                        }`}
                        style={{ height: `${height}%` }}
                      />
                    ))}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.07] border border-white/15 flex items-center justify-between gap-3">
                  <div>
                    <div className="text-[11px] uppercase tracking-wider text-sky-200 mb-0.5">
                      Edge Vision
                    </div>
                    <div className="text-xs sm:text-sm font-semibold text-white">
                      30 FPS{' '}
                      <span className="font-medium text-sky-200">
                        (YOLO + OpenCV)
                      </span>
                    </div>
                  </div>
                  <span className="px-2 py-0.5 rounded-md bg-sky-400/20 border border-sky-300/40 text-sky-200 text-[10px] font-semibold shrink-0">
                    ACTIVE
                  </span>
                </div>

                <div className="p-3.5 rounded-xl bg-white/[0.07] border border-white/15">
                  <div className="text-[11px] uppercase tracking-wider text-sky-200 mb-1">
                    Stack
                  </div>
                  <div className="text-xs sm:text-[13px] font-semibold text-white leading-relaxed">
                    React &middot; TypeScript &middot; Python &middot; ESP32
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile-only compact floating tags */}
            <div className="mt-3 flex sm:hidden flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#041225]/60 border border-white/20 text-xs font-medium text-white">
                ⚡ Full-Stack + IoT
              </span>
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#041225]/60 border border-sky-300/30 text-xs font-medium text-sky-200">
                ✦ Available for Freelance
              </span>
            </div>
          </motion.div>
        </div>

        {/* Upgraded Metrics Strip */}
        <motion.div
          ref={metricsRef}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4, ease: EDITORIAL_EASE }}
          className="mt-10 sm:mt-14 lg:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4"
        >
          {HERO_METRICS.map((metric, idx) => {
            const Icon = METRIC_ICONS[idx % METRIC_ICONS.length];
            return (
              <div
                key={metric.label}
                className="group bg-[#031022]/80 border border-white/25 rounded-2xl p-4 sm:p-5 shadow-lg hover:-translate-y-0.5 hover:border-sky-300/60 transition-all duration-200"
              >
                <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-sky-400/20 border border-sky-300/40 flex items-center justify-center text-sky-300 mb-3 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors duration-200">
                  <Icon className="w-4 h-4" />
                </div>
                <div className="font-mono text-xl sm:text-2xl lg:text-[1.75rem] font-bold text-white tracking-tight mb-1">
                  <CountUpValue value={metric.value} active={metricsInView} />
                </div>
                <div className="text-[11px] sm:text-sm text-white font-medium leading-snug">
                  {metric.label}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
