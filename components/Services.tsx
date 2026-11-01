import React, { useState, useEffect } from 'react';
import { SERVICES } from '../constants';
import { ServiceItem } from '../types';
import SpiderManLogo from './SpiderManLogo';
import { Cpu, Code2, Sparkles, Terminal, CheckCircle2, ArrowRight, X, Layers, Activity } from 'lucide-react';

const renderServiceIcon = (iconName: string) => {
  switch (iconName) {
    case 'brain':
      return <Cpu className="w-6 h-6 text-[#0C5A44]" />;
    case 'code':
      return <Code2 className="w-6 h-6 text-[#0C5A44]" />;
    case 'graduationCap':
      return <Activity className="w-6 h-6 text-[#0C5A44]" />;
    case 'sparkles':
    default:
      return <Sparkles className="w-6 h-6 text-[#0C5A44]" />;
  }
};

const Services: React.FC = () => {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);

  useEffect(() => {
    if (!selectedService) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedService(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedService]);

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      
      {/* Header */}
      <div className="relative text-center mb-16 flex flex-col items-center justify-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0C5A44]/30 text-xs font-mono text-[#0C5A44] mb-3 shadow-sm">
          <SpiderManLogo size={16} />
          <span className="tracking-wider uppercase font-bold text-[#0C5A44]">TECHNICAL SERVICES & OFFERINGS</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-[#161D26] tracking-tight mb-4 uppercase">
          Specialized Engineering Services
        </h2>
        <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base font-normal">
          Delivering end-to-end Machine Learning systems, modern web platforms, autonomous AI agent architectures, and technical mentorship.
        </p>
        <div className="w-20 h-1 bg-[#0C5A44] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Services Grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {SERVICES.map((service) => (
          <div
            key={service.id}
            className="tech-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between group"
          >
            <div>
              {/* Header */}
              <div className="flex items-center gap-4 mb-6 pb-4 border-b border-[#0C5A44]/15">
                <div className="p-3 rounded-2xl bg-[#E6F0EB] border border-[#0C5A44]/25 text-[#0C5A44] group-hover:scale-105 transition-transform shadow-xs">
                  {renderServiceIcon(service.icon)}
                </div>
                <div>
                  <h3 className="font-tech text-xl font-bold text-[#161D26] group-hover:text-[#0C5A44] transition-colors">
                    {service.title}
                  </h3>
                  <span className="font-mono text-xs text-[#0C5A44] font-semibold">
                    {service.subtitle}
                  </span>
                </div>
              </div>

              <p className="text-[#475569] text-sm leading-relaxed mb-6 font-normal">
                {service.description}
              </p>

              {/* Technologies */}
              {service.technologies && (
                <div className="flex flex-wrap gap-2 mb-6">
                  {service.technologies.slice(0, 5).map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#F8F6F2] border border-[#0C5A44]/18 text-[#334155] font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                  {service.technologies.length > 5 && (
                    <span className="px-2 py-1 text-xs font-mono text-[#64748B]">
                      +{service.technologies.length - 5} more
                    </span>
                  )}
                </div>
              )}
            </div>

            <div className="pt-4 border-t border-[#0C5A44]/15 flex items-center justify-between">
              <span className="text-xs font-mono text-[#64748B]">
                SCOPE: PRODUCTION
              </span>

              <button
                type="button"
                onClick={() => setSelectedService(service)}
                className="text-xs font-mono text-[#0C5A44] hover:text-[#084030] font-bold flex items-center gap-1 cursor-pointer"
              >
                <span>VIEW SPECIFICATIONS</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Service Specifications Modal */}
      {selectedService && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md">
          <div className="tech-card bg-white max-w-xl w-full rounded-3xl p-6 sm:p-8 border-[#0C5A44]/40 shadow-2xl">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#0C5A44]/15">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-[#E6F0EB] text-[#0C5A44]">
                  {renderServiceIcon(selectedService.icon)}
                </div>
                <div>
                  <h3 className="font-tech text-xl font-bold text-[#161D26]">
                    {selectedService.title}
                  </h3>
                  <span className="font-mono text-xs text-[#0C5A44] font-semibold">
                    {selectedService.subtitle}
                  </span>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
                className="p-2 rounded-xl bg-[#F5F2EB] text-[#475569] hover:text-[#161D26] hover:bg-[#E6F0EB] transition-colors"
                aria-label="Close"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-[#334155] text-sm leading-relaxed mb-6 font-normal">
              {selectedService.description}
            </p>

            {selectedService.specifications && (
              <div className="space-y-2.5 mb-6">
                <span className="text-xs font-mono text-[#64748B] uppercase tracking-widest block font-bold">
                  DELIVERY SPECIFICATIONS:
                </span>
                {selectedService.specifications.map((spec, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#161D26]">
                    <CheckCircle2 className="w-4 h-4 text-[#0C5A44] flex-shrink-0 mt-0.5" />
                    <span>{spec}</span>
                  </div>
                ))}
              </div>
            )}

            {selectedService.deliverables && (
              <div className="space-y-2.5 mb-6">
                <span className="text-xs font-mono text-[#64748B] uppercase tracking-widest block font-bold">
                  CONCRETE DELIVERABLES:
                </span>
                {selectedService.deliverables.map((item, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-[#161D26]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#0C5A44] mt-1.5"></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="pt-4 border-t border-[#0C5A44]/15 flex items-center justify-between">
              <a
                href="#contact"
                onClick={() => setSelectedService(null)}
                className="px-5 py-2.5 btn-primary rounded-xl font-tech text-xs uppercase font-bold tracking-wider"
              >
                REQUEST ENGAGEMENT
              </a>
              <button
                type="button"
                onClick={() => setSelectedService(null)}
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

export default Services;
