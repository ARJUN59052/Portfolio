import React from 'react';
import { SKILLS } from '../constants';
import SpiderManLogo from './SpiderManLogo';
import { Code2, Layers, Cpu, Shield, Terminal, CheckCircle } from 'lucide-react';

const getCategoryIcon = (index: number) => {
  switch (index) {
    case 0:
      return <Code2 className="w-5 h-5 text-[#0C5A44]" />;
    case 1:
      return <Layers className="w-5 h-5 text-[#0C5A44]" />;
    case 2:
      return <Cpu className="w-5 h-5 text-[#0C5A44]" />;
    case 3:
      return <Shield className="w-5 h-5 text-[#0C5A44]" />;
    case 4:
    default:
      return <Terminal className="w-5 h-5 text-[#0C5A44]" />;
  }
};

const Skills: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      
      {/* Section Header */}
      <div className="relative text-center mb-16 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0C5A44]/30 text-xs font-mono text-[#0C5A44] mb-3 shadow-sm">
          <SpiderManLogo size={16} />
          <span className="tracking-wider uppercase font-bold text-[#0C5A44]">TECHNOLOGY MATRIX & PROFICIENCY</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-[#161D26] tracking-tight mb-4 uppercase">
          Verified Technology Matrix
        </h2>
        <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base font-normal">
          Categorized technical skills derived strictly from hands-on engineering projects, deep learning research, edge microcontrollers, and full-stack development.
        </p>
        <div className="w-20 h-1 bg-[#0C5A44] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Skills Bento Grid */}
      <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
        {SKILLS.map((category, index) => (
          <div
            key={category.category}
            className="tech-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between group"
          >
            <div>
              {/* Category Header */}
              <div className="flex items-center gap-3.5 mb-6 pb-4 border-b border-[#0C5A44]/15">
                <div className="p-3 rounded-2xl bg-[#E6F0EB] border border-[#0C5A44]/25 text-[#0C5A44] group-hover:scale-105 transition-transform shadow-xs">
                  {getCategoryIcon(index)}
                </div>
                <div>
                  <h3 className="font-tech text-lg sm:text-xl font-bold text-[#161D26] leading-snug group-hover:text-[#0C5A44] transition-colors">
                    {category.category}
                  </h3>
                  <span className="font-mono text-xs text-[#64748B]">
                    MODULE 0{index + 1} • {category.items.length} VERIFIED TECHNOLOGIES
                  </span>
                </div>
              </div>

              {/* Skill Tags */}
              <div className="flex flex-wrap gap-2.5 mb-6">
                {category.items.map((skill) => (
                  <span
                    key={skill}
                    className="skill-badge px-3 py-1.5 rounded-xl text-xs font-mono font-medium bg-[#F8F6F2] border border-[#0C5A44]/18 text-[#1E293B] flex items-center gap-2 cursor-default shadow-xs"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0C5A44]"></span>
                    <span>{skill}</span>
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-[#0C5A44]/15 flex items-center justify-between text-xs font-mono text-[#64748B]">
              <span>STATUS</span>
              <span className="text-[#0C5A44] font-bold flex items-center gap-1.5">
                <CheckCircle className="w-3.5 h-3.5" />
                <span>HANDS-ON PRODUCTION VERIFIED</span>
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Skills;
