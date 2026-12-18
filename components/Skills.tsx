import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { GraduationCap, Maximize2, X, CheckCircle2 } from 'lucide-react';
import { EDUCATION, SKILLS } from '../constants';
import { SkillCategory } from '../types';
import SkillIcon from './SkillIcon';
import {
  EASE_OUT_EXPO,
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../src/components/motion';

const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory | null>(null);

  useEffect(() => {
    if (!selectedCategory) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedCategory(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedCategory]);

  return (
    <section id="skills" className="py-14 sm:py-20 lg:py-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <Reveal className="max-w-2xl mb-10 sm:mb-14">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-sky-200 bg-[#041225]/70 border border-sky-300/40 px-3 py-1 rounded-full mb-3">
            Technical Skills &amp; Education
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3 text-crisp">
            Core Stack &amp; Academic Foundation
          </h2>
          <p className="font-inter text-base text-white text-crisp">
            Click any category below to pop open the full skill list, or hover to pause the conveyor.
          </p>
        </Reveal>

        {/* Categorized Moving Icon Cards with Click-to-Pop-Open */}
        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-5 sm:gap-6 mb-8 sm:mb-10">
          {SKILLS.map((group, groupIndex) => {
            const colSpanClass =
              groupIndex < 3
                ? 'lg:col-span-2'
                : groupIndex === 4
                ? 'sm:col-span-2 lg:col-span-3'
                : 'lg:col-span-3';
            const marqueeClass =
              groupIndex % 2 === 0 ? 'animate-skill-left' : 'animate-skill-right';

            return (
              <StaggerItem key={group.category} className={colSpanClass}>
                <button
                  type="button"
                  onClick={() => setSelectedCategory(group)}
                  aria-label={`Open full list for ${group.category}`}
                  className="skill-marquee-group group/card w-full text-left h-full bg-[#031022]/80 border border-white/25 rounded-2xl p-5 sm:p-6 shadow-xl hover:border-sky-300/60 hover:-translate-y-0.5 transition-all duration-200 overflow-hidden cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-400/60"
                >
                  <div className="flex items-center justify-between mb-5 gap-2">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-wider text-sky-200">
                      {group.category}
                    </h3>
                    <span className="inline-flex items-center gap-1.5 font-mono text-[10px] text-white group-hover/card:text-sky-200 transition-colors">
                      <span>{group.items.length} skills</span>
                      <Maximize2 className="w-3 h-3 opacity-70 group-hover/card:opacity-100" />
                    </span>
                  </div>

                  {/* Seamless Moving Icon Track */}
                  <div
                    className="relative overflow-hidden py-1"
                    style={{
                      maskImage:
                        'linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)',
                      WebkitMaskImage:
                        'linear-gradient(to right, transparent, black 20px, black calc(100% - 20px), transparent)',
                    }}
                  >
                    <div className={`flex w-max ${marqueeClass}`}>
                      {[0, 1].map((dupIndex) => (
                        <div key={dupIndex} className="flex items-center gap-3 sm:gap-3.5 pr-3 sm:pr-3.5">
                          {group.items.map((skill) => (
                            <div
                              key={`${dupIndex}-${skill}`}
                              title={skill}
                              className="group/tile flex flex-col items-center w-[68px] sm:w-[76px] shrink-0 select-none"
                            >
                              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-xl bg-white/10 border border-white/15 shadow-xs flex items-center justify-center group-hover/tile:border-sky-300/70 group-hover/tile:bg-white/15 group-hover/tile:scale-110 transition-all duration-200">
                                <SkillIcon name={skill} className="w-5 h-5 sm:w-6 sm:h-6" />
                              </div>
                              <span className="mt-2 text-[11px] font-semibold text-white group-hover/tile:text-sky-300 text-center leading-tight line-clamp-2 transition-colors">
                                {skill}
                              </span>
                            </div>
                          ))}
                        </div>
                      ))}
                    </div>
                  </div>
                </button>
              </StaggerItem>
            );
          })}
        </StaggerGroup>

        {/* Education Card */}
        <Reveal delay={0.08}>
          <div className="bg-[#031022]/80 border border-white/25 rounded-2xl p-6 sm:p-7 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-sky-300/60 transition-colors duration-200">
            <div className="flex items-start sm:items-center gap-4">
              <div className="w-12 h-12 rounded-xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center text-sky-300 shrink-0">
                <GraduationCap className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mono text-[11px] font-semibold uppercase tracking-wider text-sky-200 block mb-1">
                  Education
                </span>
                <h3 className="text-lg font-bold text-white">
                  {EDUCATION.degree}
                </h3>
                <p className="font-inter text-sm text-white">
                  {EDUCATION.institution}
                </p>
              </div>
            </div>

            <span className="inline-flex items-center px-3.5 py-1.5 rounded-full bg-white/10 border border-white/15 font-mono text-xs font-semibold text-white self-start sm:self-center">
              {EDUCATION.period}
            </span>
          </div>
        </Reveal>
      </div>

      {/* Pop-Open Skill List Modal */}
      <AnimatePresence>
        {selectedCategory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2, ease: EASE_OUT_EXPO }}
            onClick={() => setSelectedCategory(null)}
            className="fixed inset-0 z-[70] bg-[#020B18]/80 flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="skill-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 8 }}
              transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[#041225]/95 border border-sky-300/30 rounded-2xl shadow-2xl overflow-hidden"
            >
              {/* Modal Header */}
              <div className="px-6 py-4 bg-white/[0.04] border-b border-white/10 flex items-center justify-between gap-4">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-sky-300 block">
                    Skill Category • {selectedCategory.items.length} items
                  </span>
                  <h3
                    id="skill-modal-title"
                    className="text-lg font-bold text-white"
                  >
                    {selectedCategory.category}
                  </h3>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedCategory(null)}
                  aria-label="Close skill list"
                  className="p-2 rounded-lg bg-white/10 border border-white/15 text-slate-200 hover:text-white hover:border-sky-300/50 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Vertical List of All Skills in Selected Category */}
              <ul className="p-5 space-y-2.5 max-h-[70vh] overflow-y-auto">
                {selectedCategory.items.map((skill, idx) => (
                  <li
                    key={skill}
                    className="flex items-center justify-between gap-3 p-3 rounded-xl bg-white/[0.05] border border-white/10 hover:border-sky-300/40 transition-colors"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <div className="w-10 h-10 rounded-lg bg-white/10 border border-white/15 flex items-center justify-center shrink-0">
                        <SkillIcon name={skill} className="w-5 h-5" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-sm font-semibold text-white truncate">
                          {skill}
                        </div>
                        <div className="font-mono text-[11px] text-sky-200">
                          {selectedCategory.category}
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="font-mono text-[11px] text-slate-200">
                        0{idx + 1}
                      </span>
                      <CheckCircle2 className="w-4 h-4 text-sky-400" />
                    </div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Skills;
