import React, { useState } from 'react';
import { EXPERIENCE } from '../constants';
import SpiderManLogo from './SpiderManLogo';
import { Briefcase, Calendar, MapPin, ChevronRight, CheckCircle2 } from 'lucide-react';

const Experience: React.FC = () => {
  const [activeExpIndex, setActiveExpIndex] = useState<number>(0);

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 relative">
      
      {/* Header */}
      <div className="relative text-center mb-16 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0C5A44]/30 text-xs font-mono text-[#0C5A44] mb-3 shadow-sm">
          <SpiderManLogo size={16} />
          <span className="tracking-wider uppercase font-bold text-[#0C5A44]">CAREER & ENGINEERING TIMELINE</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-[#161D26] tracking-tight mb-4 uppercase">
          Experience & Engineering Timeline
        </h2>
        <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base font-normal">
          Verified industry experience across Computer Vision model training, Edge AI hardware deployment, backend API pipelines, and cybersecurity digital forensics.
        </p>
        <div className="w-20 h-1 bg-[#0C5A44] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Timeline Container */}
      <div className="relative pl-8 sm:pl-16 space-y-8">

        {/* Vertical Glowing Timeline Line */}
        <div className="absolute left-[16px] sm:left-[28px] top-6 bottom-6 w-[2px] bg-gradient-to-b from-[#0C5A44] via-[#52796F] to-[#0C5A44]/20 shadow-[0_0_8px_rgba(12,90,68,0.25)] z-0"></div>

        {EXPERIENCE.map((exp, i) => {
          const isExpanded = activeExpIndex === i;

          return (
            <div
              key={i}
              onClick={() => setActiveExpIndex(i)}
              className="relative group cursor-pointer z-10"
            >
              {/* Timeline Web Node Ring */}
              <div
                className={`absolute left-[-24px] sm:left-[-38px] top-4 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
                  isExpanded
                    ? 'bg-[#0C5A44] border-white shadow-[0_0_15px_rgba(12,90,68,0.5)] scale-125'
                    : 'bg-white border-[#0C5A44]/60 group-hover:border-[#0C5A44] group-hover:scale-110 shadow-sm'
                }`}
              >
                <div className={`w-2 h-2 rounded-full ${isExpanded ? 'bg-white' : 'bg-[#0C5A44]'}`}></div>
              </div>

              {/* Experience Card */}
              <div
                className={`tech-card p-6 sm:p-8 rounded-3xl transition-all duration-300 ${
                  isExpanded ? 'tech-card-active' : ''
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <div className="flex items-center gap-2.5">
                    <span className="px-3 py-1 bg-[#E6F0EB] border border-[#0C5A44]/30 text-[#0C5A44] font-mono text-xs font-semibold uppercase tracking-wider rounded-full flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{exp.period}</span>
                    </span>

                    {exp.type && (
                      <span className="text-xs font-mono font-medium text-[#475569] bg-[#F5F2EB] px-3 py-1 rounded-lg border border-[#0C5A44]/15">
                        {exp.type}
                      </span>
                    )}
                  </div>

                  <span className="text-xs font-mono text-[#0C5A44] flex items-center gap-1 font-bold">
                    <span>{isExpanded ? 'COLLAPSE' : 'EXPANDED VIEW'}</span>
                    <ChevronRight className={`w-4 h-4 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                  </span>
                </div>

                {/* Role Title */}
                <h3 className="text-2xl font-tech font-bold text-[#161D26] group-hover:text-[#0C5A44] transition-colors mb-1">
                  {exp.role}
                </h3>

                {/* Company & Location */}
                <div className="text-sm font-mono font-semibold text-[#0C5A44] mb-6 flex items-center gap-3">
                  <span className="flex items-center gap-1.5">
                    <Briefcase className="w-4 h-4" />
                    <span>{exp.company}</span>
                  </span>
                  {exp.location && (
                    <span className="text-[#64748B] flex items-center gap-1 font-normal">
                      <MapPin className="w-3.5 h-3.5" />
                      <span>{exp.location}</span>
                    </span>
                  )}
                </div>

                {/* Mission Responsibilities */}
                <div className="space-y-3 mb-6">
                  {exp.highlights.map((h, hIdx) => (
                    <div key={hIdx} className="flex items-start gap-3">
                      <CheckCircle2 className="w-4 h-4 text-[#0C5A44] flex-shrink-0 mt-1" />
                      <div className="text-sm text-[#475569] leading-relaxed">
                        {h.title && (
                          <span className="font-bold text-[#161D26] mr-1.5">
                            {h.title}:
                          </span>
                        )}
                        <span>{h.text}</span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Pills */}
                {exp.techStack && exp.techStack.length > 0 && (
                  <div className="pt-4 border-t border-[#0C5A44]/15 flex flex-wrap items-center gap-2">
                    <span className="text-[11px] font-mono text-[#64748B] uppercase tracking-widest mr-1 font-bold">
                      STACK:
                    </span>
                    {exp.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#F8F6F2] border border-[#0C5A44]/20 text-[#334155] font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })}

      </div>
    </div>
  );
};

export default Experience;
