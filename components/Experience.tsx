import React from 'react';
import { Briefcase, MapPin, Calendar } from 'lucide-react';
import { EXPERIENCE } from '../constants';
import { Reveal, StaggerGroup, StaggerItem } from '../src/components/motion';

const Experience: React.FC = () => {
  return (
    <section id="experience" className="py-14 sm:py-20 lg:py-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <Reveal className="max-w-2xl mb-10 sm:mb-14">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-sky-200 bg-[#041225]/70 border border-sky-300/40 px-3 py-1 rounded-full mb-3">
            Experience
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3 text-crisp">
            Engineering &amp; Industry Timeline
          </h2>
          <p className="font-inter text-base text-white text-crisp">
            Production experience spanning Python REST APIs, real-time IoT dashboards, Edge Computer Vision, and network security.
          </p>
        </Reveal>

        {/* Clean Vertical Timeline with Staggered Reveal */}
        <StaggerGroup className="relative pl-5 sm:pl-8 border-l-2 border-white/25 space-y-6 sm:space-y-8">
          {EXPERIENCE.map((item) => (
            <StaggerItem key={`${item.role}-${item.period}`} className="relative">
              {/* Timeline Dot */}
              <span className="absolute -left-[29px] sm:-left-[41px] top-6 w-4 h-4 rounded-full bg-[#020B18] border-[3px] border-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.6)]" />

              <div className="bg-[#031022]/80 border border-white/25 rounded-2xl p-5 sm:p-7 shadow-xl hover:border-sky-300/60 transition-colors duration-200">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-1">
                      <h3 className="text-lg sm:text-xl font-bold text-white">
                        {item.role}
                      </h3>
                      <span className="px-2.5 py-0.5 rounded-full bg-sky-400/20 border border-sky-300/40 text-sky-100 font-mono text-[11px] font-semibold">
                        {item.type}
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-100 font-medium">
                      <span className="inline-flex items-center gap-1.5 text-white">
                        <Briefcase className="w-3.5 h-3.5 text-sky-300" />
                        {item.company}
                      </span>
                      <span className="inline-flex items-center gap-1 text-white">
                        <MapPin className="w-3.5 h-3.5 text-sky-300" />
                        {item.location}
                      </span>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.08] border border-white/20 font-mono text-xs font-semibold text-white self-start">
                    <Calendar className="w-3.5 h-3.5 text-sky-300" />
                    <span>{item.period}</span>
                  </div>
                </div>

                <ul className="space-y-2.5">
                  {item.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 font-inter text-sm sm:text-[15px] text-white/95 leading-relaxed"
                    >
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-400 shrink-0" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default Experience;
