import React from 'react';
import { MapPin, GraduationCap, Briefcase, Sparkles, Download } from 'lucide-react';
import { EDUCATION, PERSONAL_INFO } from '../constants';

const About: React.FC = () => {
  return (
    <section id="about" className="py-14 sm:py-20 lg:py-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid lg:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 items-center">
          {/* Portrait Card */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative w-full max-w-[280px] sm:max-w-sm rounded-2xl bg-[#031022]/80 border border-white/25 p-5 sm:p-6 pb-0 overflow-hidden shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <span className="font-mono text-xs font-semibold text-white">
                  {PERSONAL_INFO.location}
                </span>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-sky-400/20 border border-sky-300/40 text-sky-100 font-mono text-[11px] font-semibold">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  B.E. CSE
                </span>
              </div>
              <div className="aspect-[4/3.8] sm:aspect-[4/4.3] flex items-end justify-center">
                <img
                  src="/arjun-portrait.png"
                  alt="Arjun GS — Software & Systems Engineer"
                  className="w-full h-full object-contain object-bottom drop-shadow-[0_12px_28px_rgba(2,11,24,0.65)]"
                />
              </div>
            </div>
          </div>

          {/* Bio & Highlights */}
          <div className="lg:col-span-7 bg-[#031022]/80 border border-white/25 rounded-2xl p-5 sm:p-8 shadow-xl">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-sky-200 bg-sky-400/20 border border-sky-300/40 px-3 py-1 rounded-full mb-4">
              About Me
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-5">
              Bridging Full-Stack Software, Embedded Hardware &amp; Real-World Product Delivery.
            </h2>
            <p className="font-inter text-base text-white leading-relaxed mb-4">
              I&apos;m a Computer Science Engineering graduate passionate about building reliable systems from the metal up to the browser. Whether it&apos;s designing low-latency Python telemetry APIs, deploying computer vision models on Jetson Nano and ESP32, or shipping clean React &amp; TypeScript web applications for freelance clients, I focus on measurable speed, reliability, and polish.
            </p>
            <p className="font-inter text-base text-white/95 leading-relaxed mb-8">
              I partner with engineering teams for full-time Software, Embedded, and AI roles, and collaborate directly with founders and local businesses to design and launch fast, modern web platforms.
            </p>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.08] border border-white/15">
                <Briefcase className="w-4 h-4 text-sky-300 mb-2" />
                <div className="text-[11px] sm:text-xs font-mono text-sky-200 uppercase mb-0.5">Focus</div>
                <div className="text-xs sm:text-sm font-semibold text-white">Full-Stack &amp; Systems</div>
              </div>
              <div className="p-3.5 sm:p-4 rounded-xl bg-white/[0.08] border border-white/15">
                <GraduationCap className="w-4 h-4 text-sky-300 mb-2" />
                <div className="text-[11px] sm:text-xs font-mono text-sky-200 uppercase mb-0.5">Education</div>
                <div className="text-xs sm:text-sm font-semibold text-white">{EDUCATION.period}</div>
              </div>
              <div className="col-span-2 sm:col-span-1 p-3.5 sm:p-4 rounded-xl bg-white/[0.08] border border-white/15">
                <MapPin className="w-4 h-4 text-sky-300 mb-2" />
                <div className="text-[11px] sm:text-xs font-mono text-sky-200 uppercase mb-0.5">Location</div>
                <div className="text-xs sm:text-sm font-semibold text-white">{PERSONAL_INFO.location}</div>
              </div>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="flex items-start sm:items-center gap-2 text-xs font-mono text-white leading-relaxed">
                <Sparkles className="w-3.5 h-3.5 text-sky-300 shrink-0 mt-0.5 sm:mt-0" />
                <span>Available immediately for full-time engineering roles and select freelance builds.</span>
              </div>

              <a
                href={PERSONAL_INFO.cvUrl}
                download="Arjun_GS_CV.pdf"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-sky-400/15 border border-sky-300/35 text-xs font-semibold text-sky-200 hover:bg-sky-400/25 hover:border-sky-300/60 transition-colors shrink-0"
              >
                <Download className="w-3.5 h-3.5" />
                <span>Download CV (PDF)</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
