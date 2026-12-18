import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, ArrowUpRight, Sparkles, ChevronDown, ChevronUp } from 'lucide-react';
import { PROJECTS } from '../constants';
import { ProjectFilter } from '../types';
import { GithubIcon } from './SocialIcons';
import { EASE_OUT_EXPO } from '../src/components/motion';

const FILTERS: ProjectFilter[] = ['All', 'Freelance', 'Engineering & IoT'];

const Projects: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<ProjectFilter>('All');
  const [showAll, setShowAll] = useState<boolean>(false);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeFilter);

  const visibleProjects = showAll
    ? filteredProjects
    : filteredProjects.slice(0, 3);
  const hasMore = filteredProjects.length > 3;

  return (
    <section id="projects" className="py-14 sm:py-20 lg:py-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header + Shared-Layout Filter Tabs */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 sm:gap-6 mb-9 sm:mb-12">
          <div className="max-w-2xl">
            <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-sky-200 bg-[#041225]/70 border border-sky-300/40 px-3 py-1 rounded-full mb-3">
              Selected Work
            </span>
            <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3 text-crisp">
              Featured Freelance &amp; Engineering Projects
            </h2>
            <p className="font-inter text-base text-white text-crisp">
              Production client launches alongside real-time telemetry, biometric security, and Edge AI hardware systems.
            </p>
          </div>

          {/* Filter Pills with layoutId="active-filter-pill" */}
          <div
            className="grid grid-cols-3 sm:inline-flex items-center p-1 rounded-xl bg-[#041225]/70 border border-white/20 w-full sm:w-auto self-start md:self-auto"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setActiveFilter(filter);
                    setShowAll(false);
                  }}
                  className={`relative px-2 sm:px-4 py-2 rounded-lg text-[11px] sm:text-sm font-semibold text-center whitespace-nowrap transition-colors duration-200 cursor-pointer ${
                    isActive
                      ? 'text-sky-200'
                      : 'text-slate-100 hover:text-white'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="active-filter-pill"
                      transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                      className="absolute inset-0 rounded-lg bg-sky-400/20 border border-sky-300/40"
                    />
                  )}
                  <span className="relative z-10">{filter}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Project Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          <AnimatePresence mode="popLayout">
            {visibleProjects.map((project) => (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.25, ease: EASE_OUT_EXPO }}
                className="group bg-[#031022]/80 border border-white/25 rounded-2xl overflow-hidden shadow-xl hover:-translate-y-0.5 hover:border-sky-300/60 transition-all duration-200 flex flex-col justify-between"
              >
                <div>
                  {/* Visual Preview Header */}
                  {project.image ? (
                    <div className="relative h-40 sm:h-44 bg-[#020B18]/45 border-b border-white/10 overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        loading="lazy"
                        decoding="async"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#041225]/55 via-transparent to-transparent" />
                      <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#041225]/70 border border-white/20 text-[11px] font-mono font-medium text-white">
                        {project.category}
                      </span>
                    </div>
                  ) : (
                    <div className="relative h-44 bg-gradient-to-br from-sky-500/20 via-[#041225]/45 to-[#020B18]/50 border-b border-white/10 p-6 flex flex-col justify-between">
                      <span className="self-start px-2.5 py-1 rounded-full bg-sky-400/15 border border-sky-300/30 text-[11px] font-mono font-medium text-sky-200">
                        {project.category}
                      </span>
                      <div>
                        <div className="font-mono text-xs uppercase tracking-wider text-sky-300 mb-1 flex items-center gap-1.5">
                          <Sparkles className="w-3.5 h-3.5" />
                          <span>
                            {project.githubUrl ? 'GitHub Repository' : 'Client Delivery'}
                          </span>
                        </div>
                        <div className="text-lg font-bold text-white leading-snug line-clamp-2">
                          {project.title}
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Card Body */}
                  <div className="p-5 sm:p-6 pb-4">
                    {/* Key Metric Highlight */}
                    <div className="inline-flex items-center px-2.5 py-1 rounded-md bg-sky-400/20 border border-sky-300/35 text-sky-100 font-mono text-[11px] font-semibold mb-3">
                      {project.metric}
                    </div>

                    <h3 className="text-lg font-bold text-white leading-snug mb-2.5 group-hover:text-sky-300 transition-colors duration-200">
                      {project.title}
                    </h3>

                    <p className="font-inter text-sm text-white/95 leading-relaxed mb-5">
                      {project.summary}
                    </p>

                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-2.5 py-1 rounded-md bg-white/[0.08] border border-white/15 font-mono text-[11px] text-white"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Action Footer */}
                <div className="px-5 sm:px-6 py-3.5 sm:py-4 bg-white/[0.03] border-t border-white/10 flex items-center gap-2.5 sm:gap-3">
                  {project.liveUrl ? (
                    <motion.a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.98 }}
                      className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-sky-400 text-slate-950 text-xs font-semibold hover:bg-sky-300 transition-colors"
                    >
                      <span>Live Demo</span>
                      <ExternalLink className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-[3px]" />
                    </motion.a>
                  ) : (
                    <motion.a
                      href="#contact"
                      whileTap={{ scale: 0.98 }}
                      className="group/btn flex-1 inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/15 border border-white/25 text-white text-xs font-semibold hover:border-sky-300/60 hover:text-sky-200 transition-colors"
                    >
                      <span>Request Demo</span>
                      <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover/btn:translate-x-[3px]" />
                    </motion.a>
                  )}

                  {project.githubUrl ? (
                    <motion.a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      whileTap={{ scale: 0.98 }}
                      className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/10 border border-white/15 text-white text-xs font-semibold hover:border-sky-300/50 hover:text-sky-300 transition-colors"
                    >
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>GitHub</span>
                    </motion.a>
                  ) : (
                    <span className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-lg bg-white/[0.08] border border-white/20 text-white text-xs font-medium select-none">
                      <GithubIcon className="w-3.5 h-3.5" />
                      <span>Private Client</span>
                    </span>
                  )}
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Show All / Show Less Toggle */}
        {hasMore && (
          <div className="mt-10 flex justify-center">
            <motion.button
              type="button"
              whileTap={{ scale: 0.98 }}
              onClick={() => setShowAll((prev) => !prev)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#031022]/85 border border-sky-300/40 text-sm font-semibold text-white hover:bg-sky-400/20 hover:border-sky-300/70 hover:text-sky-200 shadow-lg transition-all cursor-pointer"
            >
              <span>
                {showAll
                  ? 'Show Less'
                  : `Show All Projects (${filteredProjects.length})`}
              </span>
              {showAll ? (
                <ChevronUp className="w-4 h-4 text-sky-300" />
              ) : (
                <ChevronDown className="w-4 h-4 text-sky-300" />
              )}
            </motion.button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
