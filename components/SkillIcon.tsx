import React from 'react';
import {
  Activity,
  Binary,
  BrainCircuit,
  Cable,
  CircuitBoard,
  Cpu,
  Eye,
  Network,
  ShieldCheck,
  TerminalSquare,
  Webhook,
  Wifi,
} from 'lucide-react';

interface SkillIconProps {
  name: string;
  className?: string;
}

export const SkillIcon: React.FC<SkillIconProps> = ({ name, className = 'w-6 h-6' }) => {
  switch (name) {
    case 'Python':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8V6h4v1H6.5S4 6.7 4 10.8s2.2 4 2.2 4h1.3v-2s-.1-2.2 2.2-2.2h4.1s2.1 0 2.1-2V4.7S16.2 2 11.9 2Zm-2.1 1.6a.75.75 0 1 1 0 1.5.75.75 0 0 1 0-1.5Z"
            fill="#3776AB"
          />
          <path
            d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8V18h-4v-1h5.6s2.5.3 2.5-3.8-2.2-4-2.2-4h-1.3v2s.1 2.2-2.2 2.2h-4.1s-2.1 0-2.1 2v3.9S7.8 22 12.1 22Zm2.1-1.6a.75.75 0 1 1 0-1.5.75.75 0 0 1 0 1.5Z"
            fill="#FFD43B"
          />
        </svg>
      );

    case 'C++':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2L20.5 7v10L12 22 3.5 17V7L12 2Z" fill="#00599C" />
          <path
            d="M12 6.8a5.2 5.2 0 1 0 3.9 8.6l-1.9-1.1a3 3 0 1 1 0-4.6l1.9-1.1A5.2 5.2 0 0 0 12 6.8Z"
            fill="#FFFFFF"
          />
          <path d="M16 11h1v-1h1v1h1v1h-1v1h-1v-1h-1v-1Zm3.5 0h.8v-1h.9v1h.8v1h-.8v1h-.9v-1h-.8v-1Z" fill="#FFFFFF" />
        </svg>
      );

    case 'C':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2L20.5 7v10L12 22 3.5 17V7L12 2Z" fill="#283593" />
          <path
            d="M12.2 6.8a5.2 5.2 0 1 0 4.2 8.3l-2-1.2a3 3 0 1 1 0-3.8l2-1.2a5.2 5.2 0 0 0-4.2-2.1Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'TypeScript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
          <path
            d="M7.5 12.2h4.2v1.3h-1.4v4.9H8.8v-4.9H7.5v-1.3Zm5.2 4.4c.5.4 1.2.6 1.8.6.7 0 1.1-.3 1.1-.7s-.3-.6-1.2-.9c-1.2-.4-2-.9-2-2 0-1.2 1-2 2.5-2 .8 0 1.5.2 2 .5l-.5 1.3c-.4-.3-1-.5-1.5-.5-.6 0-1 .2-1 .6s.4.6 1.3.9c1.3.4 2 1 2 2.1 0 1.2-1 2-2.7 2-.9 0-1.8-.3-2.3-.7l.5-1.2Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'JavaScript':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#F7DF1E" />
          <path
            d="M11.6 16.4c0 1.4-.8 2.1-2.1 2.1-.8 0-1.4-.3-1.8-.8l1.1-.8c.2.3.5.5.8.5.4 0 .6-.2.6-.8v-4.2h1.4v4Zm1.9.3c.5.4 1.1.6 1.7.6.6 0 1-.2 1-.6s-.3-.5-1.1-.8c-1.1-.4-1.8-.9-1.8-1.9 0-1.1.9-1.8 2.2-1.8.8 0 1.4.2 1.9.5l-.5 1.2c-.4-.2-.9-.4-1.4-.4-.5 0-.8.2-.8.5s.3.5 1.1.8c1.2.4 1.8.9 1.8 2 0 1.2-.9 1.9-2.4 1.9-.9 0-1.7-.3-2.2-.7l.5-1.3Z"
            fill="#0F172A"
          />
        </svg>
      );

    case 'React':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#087EA4" />
          <ellipse cx="12" cy="12" rx="9.5" ry="3.8" stroke="#087EA4" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(60 12 12)"
            stroke="#087EA4"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9.5"
            ry="3.8"
            transform="rotate(120 12 12)"
            stroke="#087EA4"
            strokeWidth="1.4"
          />
        </svg>
      );

    case 'Node.js':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M12 2.2L20.5 7.1v9.8L12 21.8l-8.5-4.9V7.1L12 2.2Z" fill="#339933" />
          <path
            d="M12 7.5c2.2 0 3.7 1.1 3.7 2.8h-1.8c0-.8-.7-1.3-1.9-1.3-1.1 0-1.8.4-1.8 1.1 0 .6.5.9 1.9 1.2 2.2.4 3.7 1 3.7 2.7 0 1.6-1.4 2.7-3.8 2.7-2.4 0-4-1.1-4-3h1.8c0 .9.8 1.5 2.2 1.5 1.2 0 2-.5 2-1.2 0-.7-.5-1-2.1-1.3-2.1-.4-3.5-1-3.5-2.6 0-1.6 1.5-2.6 3.6-2.6Z"
            fill="#FFFFFF"
          />
        </svg>
      );

    case 'Vite':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M21 4.2L12.4 20.5a.5.5 0 0 1-.9 0L3 4.2a.5.5 0 0 1 .6-.7L12 5.4l8.4-1.9a.5.5 0 0 1 .6.7Z" fill="#646CFF" />
          <path d="M15.8 3.2L10.3 4.4l-.8 7 2.7-.6-.7 3.8 2.2-.7-1.4 4.4 5-8-2.8.6 1.3-7.7Z" fill="#FFCA28" />
        </svg>
      );

    case 'Supabase':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M13.5 21.1c-.4.5-1.3.2-1.3-.5v-7.1h6.3c1.1 0 1.7 1.3 1 2.1l-6 5.5Z"
            fill="#3ECF8E"
          />
          <path
            d="M10.5 2.9c.4-.5 1.3-.2 1.3.5v7.1H5.5c-1.1 0-1.7-1.3-1-2.1l6-5.5Z"
            fill="#24B47E"
          />
        </svg>
      );

    case 'Tailwind CSS':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d="M12 6.5c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2ZM7 12.5c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.2 4.6 2.2 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.2-4.6-2.2Z"
            fill="#06B6D4"
          />
        </svg>
      );

    case 'Git':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="4.5" y="4.5" width="15" height="15" rx="3" transform="rotate(45 12 12)" fill="#F05032" />
          <circle cx="10.5" cy="9.5" r="1.4" fill="#FFFFFF" />
          <circle cx="10.5" cy="14.8" r="1.4" fill="#FFFFFF" />
          <circle cx="14.8" cy="12" r="1.4" fill="#FFFFFF" />
          <path d="M10.5 9.5v5.3M10.5 9.5l4.3 2.5" stroke="#FFFFFF" strokeWidth="1.4" />
        </svg>
      );

    case 'GitHub':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#F8FAFC" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.58 2 12.23c0 4.52 2.87 8.35 6.84 9.7.5.09.68-.22.68-.49 0-.24-.01-1.05-.01-1.9-2.78.62-3.37-1.2-3.37-1.2-.45-1.18-1.11-1.49-1.11-1.49-.91-.64.07-.62.07-.62 1 .07 1.53 1.05 1.53 1.05.89 1.57 2.34 1.12 2.91.85.09-.66.35-1.12.63-1.37-2.22-.26-4.56-1.14-4.56-5.06 0-1.12.39-2.03 1.03-2.75-.1-.26-.45-1.3.1-2.71 0 0 .84-.27 2.75 1.05A9.4 9.4 0 0 1 12 6.84c.85 0 1.71.12 2.51.34 1.91-1.32 2.75-1.05 2.75-1.05.55 1.41.2 2.45.1 2.71.64.72 1.03 1.63 1.03 2.75 0 3.93-2.34 4.8-4.57 5.05.36.32.68.94.68 1.9 0 1.37-.01 2.48-.01 2.82 0 .27.18.59.69.49A10.24 10.24 0 0 0 22 12.23C22 6.58 17.52 2 12 2Z" />
        </svg>
      );

    case 'VS Code':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M17.5 2.5L21 4.2v15.6l-3.5 1.7L9 13.7l-4.2 3.2-1.8-.9 3.6-4L3 8l1.8-.9L9 10.3l8.5-7.8Z" fill="#007ACC" />
          <path d="M17.5 6.8L11.5 12l6 5.2V6.8Z" fill="#FFFFFF" opacity="0.9" />
        </svg>
      );

    case 'Vercel':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="#F8FAFC" aria-hidden="true">
          <path d="M12 3.5L21.5 20h-19L12 3.5Z" />
        </svg>
      );

    case 'Adobe Photoshop':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <rect x="2.5" y="2.5" width="19" height="19" rx="4" fill="#001E36" />
          <text
            x="12"
            y="15.3"
            textAnchor="middle"
            fill="#31A8FF"
            fontSize="9.5"
            fontWeight="700"
            fontFamily="sans-serif"
          >
            Ps
          </text>
        </svg>
      );

    case 'Raspberry Pi':
      return (
        <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="14" r="6" fill="#C51A4A" />
          <path d="M12 8c-1.5-2.5-4-2.5-4.5-1.5 1.5 1 2.8 1.5 4.5 1.5Zm0 0c1.5-2.5 4-2.5 4.5-1.5-1.5 1-2.8 1.5-4.5 1.5Z" fill="#6CC04A" />
          <circle cx="10.2" cy="12.5" r="1" fill="#FFFFFF" opacity="0.7" />
          <circle cx="13.8" cy="12.5" r="1" fill="#FFFFFF" opacity="0.7" />
          <circle cx="12" cy="15.5" r="1" fill="#FFFFFF" opacity="0.7" />
        </svg>
      );

    case 'RESTful APIs':
      return <Webhook className={`${className} text-[#2563EB]`} />;
    case 'IoT Development':
      return <Wifi className={`${className} text-[#2563EB]`} />;
    case 'ESP32':
      return <Cpu className={`${className} text-[#DC2626]`} />;
    case 'Jetson Nano':
      return <CircuitBoard className={`${className} text-[#16A34A]`} />;
    case 'I2C':
      return <Cable className={`${className} text-[#2563EB]`} />;
    case 'UART':
      return <Activity className={`${className} text-[#0D9488]`} />;
    case 'Computer Networks':
      return <Network className={`${className} text-[#2563EB]`} />;
    case 'Cybersecurity':
      return <ShieldCheck className={`${className} text-[#059669]`} />;
    case 'Data Structures':
      return <Binary className={`${className} text-[#7C3AED]`} />;
    case 'Applied ML':
      return <BrainCircuit className={`${className} text-[#2563EB]`} />;
    case 'OpenCV/YOLO':
      return <Eye className={`${className} text-[#EA580C]`} />;
    case 'Linux/Bash':
      return <TerminalSquare className={`${className} text-sky-300`} />;
    default:
      return <Cpu className={`${className} text-[#2563EB]`} />;
  }
};

export default SkillIcon;
