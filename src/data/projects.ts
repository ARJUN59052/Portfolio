import {
  FaPython,
  FaReact,
  FaMicrochip,
  FaShieldAlt,
  FaUtensils,
  FaBrain,
} from 'react-icons/fa';
import {
  SiTypescript,
  SiTailwindcss,
  SiVite,
  SiSupabase,
  SiVercel,
  SiExpress,
  SiNextdotjs,
  SiGooglegemini,
  SiHtml5,
  SiCplusplus,
  SiFramer,
} from 'react-icons/si';
import { IoLogoJavascript } from 'react-icons/io';
import type { IconType } from 'react-icons';

export interface ProjectItem {
  id: string;
  name: string;
  category: 'Freelance' | 'Engineering & IoT';
  image: string;
  icons: IconType[];
  description: string;
  metric: string;
  github: string;
  demo: string;
}

const ProjectsData: ProjectItem[] = [
  {
    id: '1',
    name: 'V STAR Numerology & Astrology Platform',
    category: 'Freelance',
    image: '/projects/v_star_numerology.jpg',
    icons: [FaReact, SiTypescript, SiTailwindcss, SiVercel],
    metric: 'Live Production Platform',
    description:
      'Built and deployed a modern web platform featuring interactive Cosmic Blueprint calculators, Marriage Match compatibility scoring, and automated Chaldean numerology workflows.',
    github: '#',
    demo: 'https://v-star-numerology.vercel.app/',
  },
  {
    id: '2',
    name: "Dhiyaa's Cloud Kitchen Website & Branding",
    category: 'Freelance',
    image: '/projects/dhiyaas_cloud_kitchen.jpg',
    icons: [FaReact, SiVite, SiTailwindcss, FaUtensils],
    metric: 'Custom Brand + Pre-Order Site',
    description:
      'Designed a custom mother-and-daughter brand logo and developed a fast, static pre-order vegetarian website tailored for local orders in Dindigul.',
    github: '#',
    demo: '#',
  },
  {
    id: '3',
    name: 'Water Monitoring Web Dashboard',
    category: 'Engineering & IoT',
    image: '/projects/water_monitoring.jpg',
    icons: [FaReact, SiTypescript, SiVite, SiGooglegemini],
    metric: '96.4% Detection • -40% Latency',
    description:
      'Interactive real-time telemetry console processing live field dataset streams; boosted environmental anomaly detection precision to 96.4% and cut rendering latency by 40%.',
    github: 'https://github.com/ARJUN59052/Water-Monitoring-System',
    demo: 'https://water-monitoring-system-omega.vercel.app',
  },
  {
    id: '4',
    name: 'Online Biometric Voting System',
    category: 'Engineering & IoT',
    image: '/projects/voting_system.jpg',
    icons: [FaReact, SiTypescript, SiSupabase, FaShieldAlt],
    metric: '98.8% Accuracy • 0 Duplicates',
    description:
      'Fault-tolerant full-stack election portal with optical fingerprint verification, achieving 98.8% authentication accuracy with zero duplicate entries.',
    github: 'https://github.com/ARJUN59052/Online-fingerprint-voting-system-',
    demo: 'https://online-fingerprint-voting-system.vercel.app',
  },
  {
    id: '5',
    name: 'Electronic Freshness Evaluation System (Hardware + ML)',
    category: 'Engineering & IoT',
    image: '/projects/electronic_nose.jpg',
    icons: [FaPython, FaBrain, FaMicrochip, SiCplusplus],
    metric: '94.2% ML Accuracy • 3x Faster',
    description:
      'Multi-gas sensor array calibrated on empirical seafood spoilage readings; Python ML models reached 94.2% accuracy with 3x faster automated scoring.',
    github: 'https://github.com/ARJUN59052',
    demo: '#',
  },
  {
    id: '6',
    name: 'NextGenAstro — Vedic & Nakshatra Platform',
    category: 'Freelance',
    image: '/projects/nextgen_astro.jpg',
    icons: [SiHtml5, IoLogoJavascript, SiVercel],
    metric: 'GitHub + Live Vercel',
    description:
      'Web platform combining Vedic astrology and Nakshatra numerology insights with structured SEO metadata, responsive layouts, and fast static delivery on Vercel.',
    github: 'https://github.com/ARJUN59052/NextGenAstro',
    demo: 'https://nextgenastro.vercel.app',
  },
  {
    id: '7',
    name: 'NeverMiss-AI — Rapid Voice & Tracking Platform',
    category: 'Freelance',
    image: '/projects/nevermiss_ai.jpg',
    icons: [SiHtml5, SiExpress, SiSupabase, SiVercel],
    metric: 'Full-Stack Tracking + Vercel',
    description:
      'Modern SaaS landing platform with a built-in persistent visitor-tracking cookie pipeline, Express.js logging service, and Supabase database integration.',
    github: 'https://github.com/ARJUN59052/NeverMiss-AI',
    demo: 'https://never-miss-ai-tau.vercel.app',
  },
  {
    id: '8',
    name: 'SortyX-WaterMonitor — Telemetry Console',
    category: 'Engineering & IoT',
    image: '/projects/sortyx_water_monitor.jpg',
    icons: [FaReact, SiTypescript, SiVite, SiGooglegemini],
    metric: 'Live Telemetry + AI',
    description:
      'Live SortyX water quality monitoring interface built with TypeScript, Vite, and Gemini API integration for real-time environmental telemetry analytics.',
    github: 'https://github.com/ARJUN59052/SortyX-WaterMonitor',
    demo: 'https://sorty-x-water-monitor.vercel.app',
  },
  {
    id: '9',
    name: 'SortyX Voice Assistant — AI Receptionist',
    category: 'Engineering & IoT',
    image: '/projects/sortyx_voice_assistant.jpg',
    icons: [SiNextdotjs, FaReact, SiTypescript],
    metric: 'AI Voice + Scheduling UI',
    description:
      'AI-powered receptionist dashboard built with Next.js and Recharts that automates call handling, appointment booking, and live schedule analytics.',
    github: 'https://github.com/ARJUN59052/sortyx-voice-assistant',
    demo: '#',
  },
  {
    id: '10',
    name: 'AI-CHATBOT — Gemini Conversational Assistant',
    category: 'Engineering & IoT',
    image: '/projects/ai_chatbot.jpg',
    icons: [FaReact, IoLogoJavascript, SiVite, SiGooglegemini],
    metric: 'Real-Time Conversational AI',
    description:
      'Interactive conversational web assistant built with React, Vite, and Google Generative AI SDK for real-time automated query handling.',
    github: 'https://github.com/ARJUN59052/AI-CHATBOT',
    demo: 'https://ai-chatbot-nine-psi-59.vercel.app',
  },
  {
    id: '11',
    name: 'Developer Portfolio (GitHub Repository)',
    category: 'Freelance',
    image: '/projects/developer_portfolio.jpg',
    icons: [FaReact, SiTypescript, SiFramer, SiTailwindcss],
    metric: 'Open-Source Portfolio',
    description:
      'Personal Software & Systems Engineer portfolio engineered with React, TypeScript, Tailwind CSS, Framer Motion, and Vercel continuous deployment.',
    github: 'https://github.com/ARJUN59052/Portfolio',
    demo: 'https://portfolio-seven-cyan-41.vercel.app',
  },
];

export default ProjectsData;
