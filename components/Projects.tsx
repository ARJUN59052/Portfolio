import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { PROJECTS } from '../constants';
import { Project } from '../types';
import SpiderManLogo from './SpiderManLogo';
import { ExternalLink, X, Activity, ArrowRight, ShieldCheck, Cpu, Terminal, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './SocialIcons';

const categories = ['All', 'AI & ML', 'AI & IoT', 'AI & Automation', 'AI & Data Science', 'Full-Stack'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.05,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.16, 1, 0.3, 1],
    },
  },
};

const electronicNoseDataFlow = [
  { step: '01', title: 'Gas Sensors Array', desc: 'MQ-135, MQ-137 & TGS Volatile Gas Telemetry' },
  { step: '02', title: 'Signal Processing', desc: 'Baseline Correction & Custom Feature Extraction' },
  { step: '03', title: 'ML Classification', desc: 'Scikit-Learn Multi-Class Decision Models' },
  { step: '04', title: 'Freshness Scoring', desc: 'High-Precision Quality Level Prediction (>95%)' },
  { step: '05', title: 'Telemetry Output', desc: 'Edge Device Display & Alert Dashboard' },
];

const Projects: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFlowStep, setActiveFlowStep] = useState<number>(0);

  const featuredProject = PROJECTS.find((p) => p.id === 'electronic-nose') || PROJECTS[0];

  const filteredProjects = activeCategory === 'All'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  // Auto-cycle data flow diagram for featured project
  useEffect(() => {
    const interval = setInterval(() => {
      setActiveFlowStep((prev) => (prev + 1) % electronicNoseDataFlow.length);
    }, 3200);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [selectedProject]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="relative text-center mb-16 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0C5A44]/30 text-xs font-mono text-[#0C5A44] mb-3 shadow-sm">
          <SpiderManLogo size={16} />
          <span className="tracking-wider uppercase font-bold text-[#0C5A44]">PRODUCTION SYSTEMS & RESEARCH</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-[#161D26] tracking-tight mb-4 uppercase">
          Featured Engineering Projects
        </h2>
        <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base font-normal">
          Real-world Machine Learning evaluators, biometric voting systems, environmental telemetry dashboards, and embedded edge computer vision.
        </p>
        <div className="w-20 h-1 bg-[#0C5A44] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Category Filter Pills */}
      <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12">
        {categories.map((cat) => {
          const isActive = activeCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs font-mono font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer shadow-xs ${
                isActive
                  ? 'bg-[#0C5A44] text-white shadow-sm border border-[#084030]'
                  : 'bg-white text-[#475569] border border-[#0C5A44]/20 hover:border-[#0C5A44] hover:text-[#0C5A44] hover:bg-[#F4F1EA]'
              }`}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* FEATURED PROJECT CARD: Electronic Nose */}
      {featuredProject && (
        <div className="tech-card p-6 sm:p-8 rounded-3xl mb-16 border-[#0C5A44]/30 relative overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6 pb-4 border-b border-[#0C5A44]/15">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-[#E6F0EB] border border-[#0C5A44]/30 text-[#0C5A44] shadow-xs">
                <Cpu className="w-6 h-6" />
              </div>
              <div>
                <span className="font-mono text-[10.5px] text-[#0C5A44] font-bold tracking-widest block uppercase">
                  FEATURED RESEARCH PROJECT
                </span>
                <h3 className="font-tech text-xl sm:text-2xl font-bold text-[#161D26]">
                  {featuredProject.title}
                </h3>
              </div>
            </div>

            <span className="px-3.5 py-1 bg-[#E6F0EB] text-[#0C5A44] border border-[#0C5A44]/30 text-xs font-mono font-bold rounded-full">
              95.4% BENCHMARK ACCURACY
            </span>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-center mb-8">
            <div className="lg:col-span-6">
              <p className="text-[#334155] text-sm sm:text-base leading-relaxed mb-6 font-normal">
                {featuredProject.description}
              </p>

              <div className="space-y-3 mb-6">
                {featuredProject.highlights?.map((hl, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-[#475569]">
                    <CheckCircle2 className="w-4 h-4 text-[#0C5A44] flex-shrink-0 mt-0.5" />
                    <span>{hl}</span>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {featuredProject.tags.map((tag) => (
                  <span
                    key={tag}
                    className="skill-badge px-3 py-1 rounded-lg text-xs font-mono bg-[#F8F6F2] border border-[#0C5A44]/18 text-[#1E293B] cursor-default"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                <a
                  href={featuredProject.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 btn-primary rounded-xl font-tech text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <GithubIcon className="w-4 h-4" />
                  <span>VIEW REPOSITORY</span>
                </a>
                <button
                  type="button"
                  onClick={() => setSelectedProject(featuredProject)}
                  className="px-5 py-2.5 btn-secondary rounded-xl font-tech text-xs font-bold uppercase tracking-wider flex items-center gap-2"
                >
                  <span>TECHNICAL ARCHITECTURE</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Featured Image & Interactive Pipeline Diagram */}
            <div className="lg:col-span-6 flex flex-col gap-4">
              <div className="relative rounded-2xl overflow-hidden aspect-video border border-[#0C5A44]/15 bg-[#F5F2EB] shadow-md group">
                <img
                  src={featuredProject.image || '/projects/electronic_nose.jpg'}
                  alt={featuredProject.title}
                  className="w-full h-full object-cover project-img-zoom"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60" />
                <div className="absolute bottom-3 left-3 px-3 py-1 rounded-lg bg-white/95 border border-[#0C5A44]/20 text-xs font-mono text-[#0C5A44] font-bold shadow-sm">
                  REAL SENSOR ARRAY TELEMETRY
                </div>
              </div>

              {/* 5-Step Pipeline Flow */}
              <div className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#0C5A44]/18 shadow-xs">
                <span className="text-[10px] font-mono text-[#64748B] uppercase tracking-widest block mb-2 font-bold">
                  ML PIPELINE SIGNAL FLOW (LIVE STAGE 0{activeFlowStep + 1}/05):
                </span>
                <div className="grid grid-cols-5 gap-1.5">
                  {electronicNoseDataFlow.map((step, idx) => {
                    const isActive = activeFlowStep === idx;
                    return (
                      <button
                        key={step.step}
                        type="button"
                        onClick={() => setActiveFlowStep(idx)}
                        className={`p-2 rounded-xl text-left transition-all cursor-pointer ${
                          isActive
                            ? 'bg-[#0C5A44] text-white shadow-sm'
                            : 'bg-white text-[#64748B] border border-[#0C5A44]/12 hover:text-[#0C5A44]'
                        }`}
                      >
                        <div className="text-[10px] font-mono font-bold">{step.step}</div>
                        <div className="text-[10px] font-semibold truncate">{step.title}</div>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-2.5 text-xs text-[#0C5A44] font-mono font-semibold flex items-center gap-2">
                  <Activity className="w-3.5 h-3.5 animate-pulse text-[#0C5A44]" />
                  <span>{electronicNoseDataFlow[activeFlowStep].desc}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Regular Projects Grid with staggered reveal */}
      <motion.div
        key={activeCategory}
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        className="grid md:grid-cols-2 gap-8"
      >
        {filteredProjects
          .filter((p) => p.id !== 'electronic-nose' || activeCategory !== 'All')
          .map((project) => (
            <motion.div
              key={project.id}
              variants={cardVariants}
              className="h-full"
              style={{ willChange: 'transform, opacity' }}
            >
              <div className="tech-card rounded-3xl overflow-hidden flex flex-col justify-between group h-full">
                {/* Image Banner */}
                <div className="relative aspect-video w-full bg-[#F5F2EB] overflow-hidden border-b border-[#0C5A44]/15">
                  <img
                    src={project.image || '/projects/voting_system.jpg'}
                    alt={project.title}
                    className="w-full h-full object-cover project-img-zoom"
                  />
                  <div className="absolute top-3 right-3 px-3 py-1 rounded-full bg-white/95 border border-[#0C5A44]/25 text-[10.5px] font-mono font-bold text-[#0C5A44] shadow-sm backdrop-blur-md">
                    {project.category}
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex-grow flex flex-col justify-between">
                  <div>
                    <h3 className="font-tech text-xl font-bold text-[#161D26] mb-3 group-hover:text-[#0C5A44] transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-[#475569] text-sm leading-relaxed mb-6 font-normal line-clamp-3">
                      {project.description}
                    </p>

                    <div className="flex flex-wrap gap-2 mb-6">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="skill-badge px-2.5 py-1 rounded-lg text-xs font-mono bg-[#F8F6F2] border border-[#0C5A44]/18 text-[#334155] cursor-default"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="pt-4 border-t border-[#0C5A44]/15 flex items-center justify-between">
                    <a
                      href={project.repo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-mono text-[#475569] hover:text-[#0C5A44] flex items-center gap-1.5 transition-colors font-medium"
                    >
                      <GithubIcon className="w-4 h-4" />
                      <span>SOURCE REPO</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="text-xs font-mono text-[#0C5A44] hover:text-[#084030] flex items-center gap-1 font-bold cursor-pointer"
                    >
                      <span>INSPECT ARCHITECTURE</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
      </motion.div>

      {/* Project Deep Dive Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="tech-card bg-white max-w-2xl w-full rounded-3xl p-6 sm:p-8 border-[#0C5A44]/40 max-h-[90vh] overflow-y-auto shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#0C5A44]/15">
              <div>
                <span className="text-xs font-mono text-[#0C5A44] font-bold uppercase tracking-wider block">
                  {selectedProject.category} • ARCHITECTURE SPECIFICATION
                </span>
                <h3 className="font-tech text-2xl font-bold text-[#161D26]">
                  {selectedProject.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="p-2 rounded-xl bg-[#F5F2EB] text-[#475569] hover:text-[#161D26] hover:bg-[#E6F0EB] transition-colors"
                aria-label="Close Modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {selectedProject.image && (
              <div className="rounded-2xl overflow-hidden aspect-video mb-6 border border-[#0C5A44]/15">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
            )}

            <div className="space-y-4 mb-6">
              <p className="text-[#334155] text-sm sm:text-base leading-relaxed">
                {selectedProject.description}
              </p>

              {selectedProject.highlights && (
                <div className="space-y-2 pt-2">
                  <span className="text-xs font-mono text-[#64748B] uppercase tracking-widest block font-bold">
                    KEY ENGINEERING DELIVERABLES:
                  </span>
                  {selectedProject.highlights.map((hl, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-[#161D26]">
                      <CheckCircle2 className="w-4 h-4 text-[#0C5A44] flex-shrink-0 mt-0.5" />
                      <span>{hl}</span>
                    </div>
                  ))}
                </div>
              )}

              {selectedProject.technologies && (
                <div className="pt-2">
                  <span className="text-xs font-mono text-[#64748B] uppercase tracking-widest block mb-2 font-bold">
                    TECHNOLOGY STACK:
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.technologies.map((t) => (
                      <span
                        key={t}
                        className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#E6F0EB] text-[#0C5A44] border border-[#0C5A44]/25 font-semibold"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#0C5A44]/15 flex items-center justify-between">
              <a
                href={selectedProject.repo}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 btn-primary rounded-xl font-tech text-xs uppercase font-bold tracking-wider flex items-center gap-2"
              >
                <GithubIcon className="w-4 h-4" />
                <span>EXPLORE SOURCE CODE</span>
              </a>
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                className="px-4 py-2.5 btn-secondary rounded-xl font-tech text-xs uppercase font-bold tracking-wider"
              >
                CLOSE
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};

export default Projects;
