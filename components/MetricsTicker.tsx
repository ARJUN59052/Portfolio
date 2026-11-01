import React from 'react';
import { Cpu, Zap, ShieldCheck, Award, Layers } from 'lucide-react';

interface MetricItem {
  value: string;
  label: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
}

const metrics: MetricItem[] = [
  {
    value: '10,000+',
    label: 'Daily Telemetry Requests',
    sublabel: 'Sub-150ms Python APIs',
    icon: Zap,
  },
  {
    value: '30 FPS',
    label: 'Embedded CV Processing',
    sublabel: 'Jetson Nano, ESP32 & YOLO',
    icon: Cpu,
  },
  {
    value: '99.5%',
    label: 'Hardware-Software Uptime',
    sublabel: '-35% Debugging Cycles',
    icon: Layers,
  },
  {
    value: '< 0.2%',
    label: 'Protocol Packet Loss',
    sublabel: '100+ Hours I2C & UART',
    icon: ShieldCheck,
  },
  {
    value: '2026',
    label: 'B.E. Computer Science',
    sublabel: 'Dhanalakshmi Srinivasan Eng.',
    icon: Award,
  },
];

interface MetricsTickerProps {
  isDarkMode?: boolean;
}

const MetricsTicker: React.FC<MetricsTickerProps> = ({ isDarkMode = false }) => {
  return (
    <div
      className={`relative z-10 border-y transition-colors duration-500 backdrop-blur-xl shadow-sm ${
        isDarkMode
          ? 'border-white/[0.08] bg-[#0A0F1D]/90 text-white shadow-md'
          : 'border-[#0C5A44]/15 bg-white/90 text-[#1E293B]'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6 sm:gap-8 items-center">
          {metrics.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                className="flex items-center gap-3.5 group transition-transform duration-200 hover:-translate-y-0.5"
              >
                <div
                  className={`w-11 h-11 rounded-xl border flex items-center justify-center group-hover:scale-105 transition-all shadow-sm flex-shrink-0 ${
                    isDarkMode
                      ? 'bg-slate-900 border-white/10 text-sky-400'
                      : 'bg-[#E6F0EB] border-[#0C5A44]/25 text-[#0C5A44]'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                </div>
                <div className="min-w-0">
                  <div
                    className={`font-display text-2xl sm:text-3xl font-black tracking-tight ${
                      isDarkMode ? 'text-sky-400' : 'text-[#0C5A44]'
                    }`}
                  >
                    <span>{item.value}</span>
                  </div>
                  <div
                    className={`text-xs font-semibold truncate ${
                      isDarkMode ? 'text-slate-200' : 'text-[#161D26]'
                    }`}
                  >
                    {item.label}
                  </div>
                  <div
                    className={`text-[10.5px] font-mono truncate ${
                      isDarkMode ? 'text-slate-400' : 'text-[#64748B]'
                    }`}
                  >
                    {item.sublabel}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default MetricsTicker;
