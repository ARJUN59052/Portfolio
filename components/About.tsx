import React from 'react';
import { PERSONAL_INFO, EDUCATION } from '../constants';
import SpiderManLogo from './SpiderManLogo';
import { Cpu, Eye, Code2, Shield, Radio, Activity, CheckCircle2, Award } from 'lucide-react';

const engineeringDomains = [
  { name: 'Web & Backend Architecture', icon: Code2, desc: 'React, Node.js, Vite, Supabase, RESTful APIs', status: 'ACTIVE' },
  { name: 'Embedded Systems & IoT', icon: Activity, desc: 'ESP32, Raspberry Pi, Jetson Nano, I2C, UART', status: 'DEPLOYED' },
  { name: 'Computer Vision & Applied ML', icon: Eye, desc: 'OpenCV, YOLO, 30 FPS Processing, Sensor Telemetry', status: 'ACTIVE' },
  { name: 'Cybersecurity & Forensics', icon: Shield, desc: 'Threat Modeling, Vulnerability Patching, Cryptography', status: 'VERIFIED' },
  { name: 'Data & Core Computer Science', icon: Cpu, desc: 'Computer Networks, Data Structures, Applied ML', status: 'ACTIVE' },
  { name: 'Microcontroller Integration', icon: Radio, desc: '<0.2% Packet Loss Over 100+ Hours Transmission', status: 'INTEGRATED' },
];

const About: React.FC = () => {
  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      
      {/* Section Header */}
      <div
        className="relative text-center mb-16 flex flex-col items-center justify-center"
      >
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white border border-[#0C5A44]/30 text-xs font-mono text-[#0C5A44] mb-3 shadow-sm">
          <SpiderManLogo size={16} />
          <span className="tracking-wider uppercase font-bold text-[#0C5A44]">ENGINEER PROFILE & CAPABILITIES</span>
        </div>
        <h2 className="text-3xl sm:text-4xl lg:text-5xl font-display font-black text-[#161D26] tracking-tight mb-4 uppercase">
          Engineering Profile & Core Expertise
        </h2>
        <p className="text-[#475569] max-w-2xl mx-auto text-sm sm:text-base font-normal">
          Computer Science Engineering graduate experienced in scalable web applications, backend API architecture, embedded IoT systems, cybersecurity, and data analysis.
        </p>
        <div className="w-20 h-1 bg-[#0C5A44] mx-auto mt-4 rounded-full"></div>
      </div>

      {/* Profile Spotlight Grid: Studio Portrait + Objective */}
      <div className="grid lg:grid-cols-12 gap-8 items-stretch mb-8">
        
        {/* Left Column: Authentic Professional Portrait Card */}
        <div
          className="lg:col-span-5 tech-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between overflow-hidden relative group"
        >
          <div className="relative rounded-2xl overflow-hidden aspect-[4/5] w-full border border-[#0C5A44]/15 bg-[#F5F2EB] mb-6 shadow-md flex items-center justify-center">
            <img
              src="/arjun-cutout.png"
              alt="Arjun GS - Software & Systems Engineer"
              className="w-full h-full object-contain object-bottom group-hover:scale-105 transition-transform duration-500 drop-shadow-lg"
            />
            
            {/* Overlay Status Badge */}
            <div className="absolute bottom-4 left-4 right-4 p-3 rounded-xl bg-white/95 border border-[#0C5A44]/20 backdrop-blur-md flex items-center justify-between shadow-lg">
              <div>
                <div className="font-tech text-sm font-bold text-[#161D26] tracking-wide">
                  ARJUN GS
                </div>
                <div className="font-mono text-[10px] text-[#0C5A44] font-semibold">
                  SOFTWARE & SYSTEMS ENGINEER
                </div>
              </div>
              <span className="px-2.5 py-1 rounded-full bg-[#E6F0EB] text-[#0C5A44] border border-[#0C5A44]/30 text-[9.5px] font-mono font-bold flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#0C5A44] animate-ping"></span>
                <span>VERIFIED</span>
              </span>
            </div>
          </div>

          <div className="flex items-center justify-between text-xs font-mono text-[#64748B] pt-3 border-t border-[#0C5A44]/15">
            <span>DEGREE PROGRAM</span>
            <span className="text-[#161D26] font-semibold">{EDUCATION.degree}</span>
          </div>
        </div>

        {/* Right Column: Professional Summary & Verified Pillars */}
        <div
          className="lg:col-span-7 tech-card p-6 sm:p-8 rounded-3xl flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#0C5A44]/15">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-[#E6F0EB] border border-[#0C5A44]/30 flex items-center justify-center text-[#0C5A44] shadow-sm">
                  <Cpu className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-tech text-xl font-bold text-[#161D26]">PROFESSIONAL SUMMARY</h3>
                  <span className="font-mono text-xs text-[#0C5A44] font-semibold">B.E. COMPUTER SCIENCE GRADUATE (2022 – 2026)</span>
                </div>
              </div>
              <span className="hidden sm:inline-flex px-3 py-1 bg-[#E6F0EB] text-[#0C5A44] border border-[#0C5A44]/30 text-[10.5px] font-mono font-bold rounded-full">
                PRODUCTION READY
              </span>
            </div>

            <p className="text-[#334155] text-sm sm:text-base leading-relaxed mb-6 font-normal">
              {PERSONAL_INFO.objective}
            </p>

            <div className="space-y-3.5 mb-6">
              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F6F2] border border-[#0C5A44]/15">
                <CheckCircle2 className="w-5 h-5 text-[#0C5A44] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#161D26] font-bold text-sm block">Backend API Architecture & Full-Stack Web</span>
                  <span className="text-[#64748B] text-xs">Python RESTful APIs and data pipelines handling 10,000+ daily telemetry requests with sub-150ms response times.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F6F2] border border-[#0C5A44]/15">
                <CheckCircle2 className="w-5 h-5 text-[#0C5A44] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#161D26] font-bold text-sm block">Embedded IoT Systems & Edge Computer Vision</span>
                  <span className="text-[#64748B] text-xs">Microcontrollers (ESP32, Raspberry Pi, Jetson Nano) running OpenCV/YOLO models at 30 FPS across 5+ deployed units.</span>
                </div>
              </div>

              <div className="flex items-start gap-3 p-3.5 rounded-xl bg-[#F8F6F2] border border-[#0C5A44]/15">
                <CheckCircle2 className="w-5 h-5 text-[#0C5A44] flex-shrink-0 mt-0.5" />
                <div>
                  <span className="text-[#161D26] font-bold text-sm block">Cybersecurity Forensics & Digital Defense</span>
                  <span className="text-[#64748B] text-xs">Threat modeling across 15+ network nodes, patching 8 critical vulnerabilities, and cryptographic routines with 100% exploit detection.</span>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-[#0C5A44]/15 flex items-center justify-between text-xs font-mono text-[#64748B]">
            <span>INSTITUTION</span>
            <span className="text-[#0C5A44] font-bold truncate ml-2">{EDUCATION.institution}</span>
          </div>
        </div>

      </div>

      {/* Engineering Domain Modules Grid */}
      <div
        className="tech-card p-6 sm:p-8 rounded-3xl"
      >
        <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#0C5A44]/15">
          <div className="flex items-center gap-2">
            <Award className="w-5 h-5 text-[#0C5A44]" />
            <h3 className="font-tech text-xl font-bold text-[#161D26] tracking-wide">
              CORE TECHNICAL DOMAINS
            </h3>
          </div>
          <span className="font-mono text-xs text-[#0C5A44] font-bold bg-[#E6F0EB] px-2.5 py-1 rounded-full border border-[#0C5A44]/20">
            6 ACTIVE DISCIPLINES
          </span>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {engineeringDomains.map((domain) => {
            const IconComponent = domain.icon;
            return (
              <div
                key={domain.name}
                className="p-4 rounded-2xl bg-[#F8F6F2] border border-[#0C5A44]/15 hover:border-[#0C5A44] hover:shadow-md transition-all group"
              >
                <div className="flex items-center justify-between mb-2">
                  <div className="p-2 rounded-xl bg-[#E6F0EB] text-[#0C5A44] group-hover:scale-110 transition-transform">
                    <IconComponent className="w-4 h-4" />
                  </div>
                  <span className="text-[9.5px] font-mono font-bold text-[#0C5A44] bg-white px-2 py-0.5 rounded border border-[#0C5A44]/25 shadow-xs">
                    {domain.status}
                  </span>
                </div>
                <div className="font-tech text-sm font-bold text-[#161D26] tracking-wide group-hover:text-[#0C5A44] transition-colors">
                  {domain.name}
                </div>
                <div className="text-xs font-mono text-[#64748B] mt-1">
                  {domain.desc}
                </div>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
};

export default About;
