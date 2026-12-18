import React from 'react';
import { Code2, Cpu, ShieldCheck, Check } from 'lucide-react';
import { SERVICES } from '../constants';
import {
  Reveal,
  StaggerGroup,
  StaggerItem,
} from '../src/components/motion';

const ICON_MAP = {
  code: Code2,
  cpu: Cpu,
  shield: ShieldCheck,
};

const Services: React.FC = () => {
  return (
    <section id="freelance" className="py-14 sm:py-20 lg:py-24 bg-transparent border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Section Header */}
        <Reveal className="max-w-2xl mb-10 sm:mb-14">
          <span className="inline-block font-mono text-xs font-semibold uppercase tracking-wider text-sky-200 bg-[#041225]/70 border border-sky-300/40 px-3 py-1 rounded-full mb-3">
            Services / What I Do
          </span>
          <h2 className="text-2xl sm:text-4xl font-bold tracking-tight text-white mb-3 text-crisp">
            Built for Engineering Teams &amp; Freelance Clients
          </h2>
          <p className="font-inter text-base text-white text-crisp">
            From production IoT telemetry pipelines to high-converting client websites, I deliver clean, maintainable software end-to-end.
          </p>
        </Reveal>

        {/* 3-Column Card Grid (2-up on Tablet, 3-up on Desktop) */}
        <StaggerGroup className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {SERVICES.map((service, idx) => {
            const Icon = ICON_MAP[service.icon];
            const tabletSpan = idx === 2 ? 'sm:col-span-2 lg:col-span-1' : '';
            return (
              <StaggerItem key={service.id} className={`h-full ${tabletSpan}`}>
                <div className="group h-full bg-[#031022]/80 border border-white/25 rounded-2xl p-5 sm:p-7 shadow-xl hover:-translate-y-0.5 hover:border-sky-300/60 transition-all duration-200 flex flex-col justify-between">
                  <div>
                    <div className="w-11 h-11 rounded-xl bg-sky-400/20 border border-sky-300/40 flex items-center justify-center text-sky-300 mb-5 group-hover:bg-sky-400 group-hover:text-slate-950 transition-colors duration-200">
                      <Icon className="w-5 h-5" />
                    </div>

                    <h3 className="text-lg sm:text-xl font-bold text-white mb-2.5">
                      {service.title}
                    </h3>

                    <p className="font-inter text-sm text-white/95 leading-relaxed mb-6">
                      {service.description}
                    </p>
                  </div>

                  <ul className="space-y-2 pt-4 border-t border-white/15">
                    {service.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs font-mono text-white"
                      >
                        <Check className="w-3.5 h-3.5 text-sky-300 shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </StaggerItem>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
};

export default Services;
