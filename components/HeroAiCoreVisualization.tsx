import React, { useState, useEffect, useRef } from 'react';
import { Cpu, Eye, Zap, Layers, Activity, Sparkles, Terminal } from 'lucide-react';

interface TechNode {
  name: string;
  category: 'AI/CV' | 'Edge' | 'Full-Stack';
  angle: number;
  radius: number;
  color: string;
  tagline: string;
}

// 11 distinct nodes with calibrated alternating orbital radii (168px & 220px)
// Guaranteed zero overlap and optimal spacing around the central engine
const techNodes: TechNode[] = [
  { name: 'Python', category: 'AI/CV', angle: 0, radius: 220, color: '#38BDF8', tagline: 'Applied ML, OpenCV/YOLO, REST APIs' },
  { name: 'C++ / C', category: 'Edge', angle: 35, radius: 168, color: '#60A5FA', tagline: 'Embedded Firmware & Data Structures' },
  { name: 'React & Vite', category: 'Full-Stack', angle: 68, radius: 220, color: '#00E5FF', tagline: 'Responsive Telemetry Dashboards' },
  { name: 'Node.js & APIs', category: 'Full-Stack', angle: 102, radius: 168, color: '#818CF8', tagline: '10,000+ Daily Requests, Sub-150ms' },
  { name: 'Networking', category: 'Edge', angle: 136, radius: 220, color: '#38BDF8', tagline: 'TCP/IP, Socket Comm, Protocols & Architecture' },
  { name: 'ESP32 & IoT', category: 'Edge', angle: 170, radius: 168, color: '#10B981', tagline: 'Microcontrollers & Sensor Telemetry' },
  { name: 'I2C / UART', category: 'Edge', angle: 204, radius: 220, color: '#34D399', tagline: '<0.2% Packet Loss over 100+ Hours' },
  { name: 'Jetson Nano', category: 'Edge', angle: 238, radius: 168, color: '#60A5FA', tagline: 'Embedded Edge GPU Processing' },
  { name: 'Computer Vision', category: 'AI/CV', angle: 270, radius: 222, color: '#00E5FF', tagline: '30 FPS OpenCV & YOLO Inference' },
  { name: 'Cybersecurity', category: 'Full-Stack', angle: 304, radius: 168, color: '#FF1744', tagline: 'Threat Modeling & Digital Forensics' },
  { name: 'Supabase', category: 'Full-Stack', angle: 338, radius: 220, color: '#34D399', tagline: 'Database Architecture & Auth' },
];

const HeroAiCoreVisualization: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouseOffset, setMouseOffset] = useState({ x: 0, y: 0 });
  const [activeNode, setActiveNode] = useState<TechNode>(techNodes[0]);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) / (rect.width / 2);
      const y = (e.clientY - rect.top - rect.height / 2) / (rect.height / 2);
      setMouseOffset({ x, y });
    };

    const container = containerRef.current;
    if (container) {
      container.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (container) {
        container.removeEventListener('mousemove', handleMouseMove);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[560px] aspect-square mx-auto flex items-center justify-center select-none"
      style={{
        transform: `perspective(1000px) rotateY(${mouseOffset.x * 10}deg) rotateX(${-mouseOffset.y * 10}deg)`,
        transition: 'transform 0.2s cubic-bezier(0.16, 1, 0.3, 1)',
      }}
    >
      {/* Outer Data Bus Orbit Ring (Radius 220px -> Diameter 440px) */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[440px] h-[440px] rounded-full border border-sky-500/20 animate-spin-slow pointer-events-none">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-sky-400 shadow-[0_0_15px_#38BDF8]"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-2.5 h-2.5 rounded-full bg-indigo-400 shadow-[0_0_12px_#818CF8]"></div>
      </div>

      {/* Inner Concentric Orbit Ring (Radius 168px -> Diameter 336px) */}
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[336px] h-[336px] rounded-full border border-indigo-500/25 animate-spin-slow pointer-events-none"
        style={{ animationDirection: 'reverse', animationDuration: '32s' }}
      >
        <div className="absolute top-1/2 right-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-emerald-400 shadow-[0_0_12px_#10B981]"></div>
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-2.5 h-2.5 rounded-full bg-sky-400 shadow-[0_0_12px_#38BDF8]"></div>
      </div>

      {/* SVG Neural Synaptic Rays connecting Core to Nodes */}
      <svg
        viewBox="0 0 560 560"
        className="absolute inset-0 w-full h-full pointer-events-none z-0"
      >
        <defs>
          <radialGradient id="neuralCoreAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.25" />
            <stop offset="60%" stopColor="#6366F1" stopOpacity="0.08" />
            <stop offset="100%" stopColor="#080C16" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Ambient Center Glow */}
        <circle cx="280" cy="280" r="160" fill="url(#neuralCoreAura)" />

        {/* Synaptic Radiating Data Lines */}
        {techNodes.map((node) => {
          const rad = (node.angle * Math.PI) / 180;
          const x = node.radius * Math.cos(rad);
          const y = node.radius * Math.sin(rad);
          const targetX = 280 + x;
          const targetY = 280 + y;
          const isActive = activeNode.name === node.name;

          return (
            <g key={node.name}>
              <line
                x1={280}
                y1={280}
                x2={targetX}
                y2={targetY}
                stroke={isActive ? (node.color || '#38BDF8') : 'rgba(255, 255, 255, 0.14)'}
                strokeWidth={isActive ? '2' : '1'}
                strokeDasharray={isActive ? 'none' : '3 3'}
                opacity={isActive ? 1 : 0.45}
              />
              <circle
                cx={280 + x * 0.52}
                cy={280 + y * 0.52}
                r={isActive ? '3' : '1.5'}
                fill={isActive ? (node.color || '#38BDF8') : '#64748B'}
                className={isActive ? 'animate-ping' : ''}
              />
            </g>
          );
        })}
      </svg>

      {/* Central Silicon AI Core Processor */}
      <div className="relative z-10 w-44 h-44 rounded-2xl bg-[#0B1222]/95 border border-sky-500/40 backdrop-blur-xl flex flex-col items-center justify-center text-center p-4 shadow-[0_0_40px_rgba(56,189,248,0.25),inset_0_1px_0_rgba(255,255,255,0.15)] group transition-all duration-300">
        {/* Glowing Sub-Aura */}
        <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-sky-500/15 via-transparent to-indigo-500/15 pointer-events-none" />

        {/* Core Chip Icon */}
        <div className="w-12 h-12 rounded-xl bg-slate-900 border border-sky-400/50 flex items-center justify-center text-sky-400 shadow-md mb-2 group-hover:scale-105 transition-transform">
          <Cpu className="w-6 h-6 animate-pulse" />
        </div>

        <div className="font-mono text-[9px] text-sky-400 font-bold uppercase tracking-widest flex items-center gap-1.5 mb-1">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping"></span>
          <span>SYSTEMS ENGINE</span>
        </div>

        <span className="font-tech text-sm font-bold text-white tracking-wide block truncate max-w-[140px]">
          {activeNode.name}
        </span>

        <span className="font-mono text-[9px] text-slate-400 line-clamp-1 mt-0.5 max-w-[150px]">
          {activeNode.tagline}
        </span>
      </div>

      {/* Orbiting Tech Nodes (Positioned with zero collision via calibrated two-tier radii) */}
      {techNodes.map((node) => {
        const rad = (node.angle * Math.PI) / 180;
        const x = Math.round(node.radius * Math.cos(rad) * 10) / 10;
        const y = Math.round(node.radius * Math.sin(rad) * 10) / 10;
        const isActive = activeNode.name === node.name;

        return (
          <button
            key={node.name}
            type="button"
            onClick={() => setActiveNode(node)}
            onMouseEnter={() => setActiveNode(node)}
            className={`absolute z-20 px-3 py-1.5 rounded-xl font-mono text-[11px] font-semibold tracking-wide transition-all duration-200 shadow-lg whitespace-nowrap border flex items-center gap-2 cursor-pointer ${
              isActive
                ? 'bg-slate-900 text-white border-sky-400 shadow-[0_0_20px_rgba(56,189,248,0.5)] scale-110'
                : 'bg-slate-950/90 text-slate-300 border-white/10 hover:border-sky-500/40 hover:text-white hover:scale-105'
            }`}
            style={{
              left: '50%',
              top: '50%',
              transform: `translate(calc(-50% + ${x}px), calc(-50% + ${y}px))`,
            }}
          >
            <span
              className="w-1.5 h-1.5 rounded-full"
              style={{ backgroundColor: node.color, boxShadow: `0 0 8px ${node.color}` }}
            />
            <span>{node.name}</span>
          </button>
        );
      })}
    </div>
  );
};

export default HeroAiCoreVisualization;
