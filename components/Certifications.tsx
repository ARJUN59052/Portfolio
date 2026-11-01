import React from 'react';
import { CERTIFICATES, EDUCATION } from '../constants';
import SpiderManLogo from './SpiderManLogo';
import { Award, GraduationCap, ShieldCheck, CheckCircle2 } from 'lucide-react';

const Certifications: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="relative text-center mb-16 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0C5A44]/30 text-xs font-mono text-[#0C5A44] mb-3 shadow-sm">
          <SpiderManLogo size={16} />
          <span className="tracking-wider uppercase font-bold text-[#0C5A44]">ACADEMIC DEGREES & ACCREDITATION</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-[#161D26] tracking-tight mb-4 uppercase">
          Education & Certifications
        </h2>
        <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base font-normal">
          Formal university degree in Computer Science Engineering and verified industry certifications in Cybersecurity and software programming.
        </p>
        <div className="w-20 h-1 bg-[#0C5A44] mx-auto mt-4 rounded-full"></div>
      </div>

      <div className="grid md:grid-cols-12 gap-8 items-stretch">
        
        {/* Education Card */}
        <div className="md:col-span-6 tech-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#0C5A44]/15">
              <div className="p-3 rounded-2xl bg-[#E6F0EB] border border-[#0C5A44]/25 text-[#0C5A44]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <span className="px-3 py-1 bg-[#E6F0EB] border border-[#0C5A44]/30 text-[#0C5A44] font-mono text-xs font-bold uppercase tracking-wider rounded-full">
                {EDUCATION.period}
              </span>
            </div>

            <span className="text-xs font-mono text-[#0C5A44] font-bold uppercase tracking-widest block mb-2">
              UNDERGRADUATE DEGREE PROGRAM
            </span>

            <h3 className="text-2xl font-tech font-bold text-[#161D26] mb-3">
              {EDUCATION.degree}
            </h3>

            <p className="text-[#475569] text-sm leading-relaxed mb-6 font-normal">
              {EDUCATION.institution}
            </p>

            <div className="space-y-2.5 text-xs text-[#334155]">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0C5A44]" />
                <span>Specialized in Full-Stack Web Development, Embedded IoT & Cybersecurity</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#0C5A44]" />
                <span>Final Year Engineering Capstone: Electronic Nose Seafood Freshness ML</span>
              </div>
            </div>
          </div>

          <div className="pt-6 border-t border-[#0C5A44]/15 flex items-center justify-between text-xs font-mono text-[#64748B] mt-6">
            <span>GRADUATION STATUS</span>
            <span className="text-[#0C5A44] font-bold">{EDUCATION.badge}</span>
          </div>
        </div>

        {/* Certifications List */}
        <div className="md:col-span-6 space-y-4">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-xs font-mono text-[#64748B] uppercase tracking-widest font-bold flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#0C5A44]" />
              <span>INDUSTRY VERIFIED CREDENTIALS</span>
            </span>
            <span className="text-xs font-mono text-[#0C5A44] font-bold">
              3 VERIFIED
            </span>
          </div>

          {CERTIFICATES.map((cert, i) => (
            <div key={i} className="tech-card p-5 sm:p-6 rounded-2xl flex items-center justify-between gap-4 group">
              <div className="flex items-center gap-4">
                <div className="p-3 rounded-xl bg-[#E6F0EB] border border-[#0C5A44]/25 text-[#0C5A44] flex-shrink-0 group-hover:scale-105 transition-transform">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-[#161D26] mb-1 group-hover:text-[#0C5A44] transition-colors">
                    {cert.name}
                  </h4>
                  <p className="text-xs font-mono text-[#64748B]">
                    ISSUER: <span className="text-[#161D26] font-semibold">{cert.issuer}</span> {cert.date && `• ${cert.date}`}
                  </p>
                </div>
              </div>

              {cert.badge && (
                <span className="px-3 py-1 bg-[#F8F6F2] text-[#0C5A44] text-[10px] font-mono font-bold uppercase tracking-wider rounded-lg border border-[#0C5A44]/20 whitespace-nowrap">
                  {cert.badge}
                </span>
              )}
            </div>
          ))}
        </div>

      </div>
    </div>
  );
};

export default Certifications;
