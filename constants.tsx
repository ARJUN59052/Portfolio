import {
  MetricItem,
  ServiceItem,
  ProjectItem,
  ExperienceItem,
  SkillCategory,
} from './types';

export const PERSONAL_INFO = {
  name: 'Arjun GS',
  brandLogo: 'Arjun GS',
  role: 'Software & Systems Engineer & Freelance Developer',
  location: 'Chennai, India',
  email: 'dhiyaarjun073@gmail.com',
  phone: '+91 8122129005',
  whatsappUrl: 'https://wa.me/918122129005',
  cvUrl: '/Arjun_GS_CV.pdf',
  githubUrl: 'https://github.com/ARJUN59052',
  linkedinUrl: 'https://www.linkedin.com/in/arjun-kumar-763bb6225',
};

export const HERO_METRICS: MetricItem[] = [
  { value: '10,000+', label: 'Daily API Requests Handled' },
  { value: '99.5%', label: 'Production System Uptime' },
  { value: '30 FPS', label: 'Edge Computer Vision Rate' },
  { value: '98.8%', label: 'Biometric Auth Accuracy' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'fullstack-dashboards',
    title: 'Full-Stack Web & Dashboards',
    description:
      'Fast, responsive React/TypeScript web apps, real-time telemetry consoles, and Supabase/Node.js backends.',
    highlights: ['React & TypeScript UI', 'Real-Time Telemetry Consoles', 'Supabase & Node.js APIs'],
    icon: 'code',
  },
  {
    id: 'iot-edge-ai',
    title: 'IoT & Edge AI Systems',
    description:
      'ESP32, Raspberry Pi, and Jetson Nano prototyping with OpenCV/YOLO vision and reliable cloud data pipelines.',
    highlights: ['ESP32 / Pi / Jetson Nano', 'OpenCV & YOLO Inference', 'I2C / UART Cloud Pipelines'],
    icon: 'cpu',
  },
  {
    id: 'freelance-security',
    title: 'Freelance Web Builds & Security',
    description:
      'End-to-end client websites, custom portals, SSL/CSP hardening, and performance optimization.',
    highlights: ['Custom Client Websites', 'SSL / CSP Hardening', 'Speed & SEO Optimization'],
    icon: 'shield',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'v-star-numerology',
    title: 'V STAR Numerology & Astrology Platform',
    summary:
      'Built and deployed a modern web platform featuring interactive Cosmic Blueprint calculators, Marriage Match compatibility scoring, and automated Chaldean numerology workflows.',
    category: 'Freelance',
    tags: ['React', 'TypeScript', 'Tailwind CSS', 'Vercel'],
    metric: 'Live Production Platform',
    image: '/projects/v_star_numerology.jpg',
    liveUrl: 'https://v-star-numerology.vercel.app/',
  },
  {
    id: 'dhiyaas-cloud-kitchen',
    title: "Dhiyaa's Cloud Kitchen Website & Branding",
    summary:
      'Designed a custom mother-and-daughter brand logo and developed a fast, static pre-order vegetarian website tailored for local orders in Dindigul.',
    category: 'Freelance',
    tags: ['React', 'Vite', 'Tailwind CSS', 'Branding/UI'],
    metric: 'Custom Brand + Pre-Order Site',
    image: '/projects/dhiyaas_cloud_kitchen.jpg',
  },
  {
    id: 'nextgen-astro',
    title: 'NextGenAstro — Vedic & Nakshatra Platform',
    summary:
      'Web platform combining Vedic astrology and Nakshatra numerology insights with structured SEO metadata, responsive layouts, and fast static delivery on Vercel.',
    category: 'Freelance',
    tags: ['HTML', 'CSS', 'JavaScript', 'Vercel'],
    metric: 'GitHub + Live Vercel',
    image: '/projects/nextgen_astro.jpg',
    liveUrl: 'https://nextgenastro.vercel.app',
    githubUrl: 'https://github.com/ARJUN59052/NextGenAstro',
  },
  {
    id: 'nevermiss-ai',
    title: 'NeverMiss-AI — Rapid Voice & Tracking Platform',
    summary:
      'Modern SaaS landing platform with a built-in persistent visitor-tracking cookie pipeline, Express.js logging service, and Supabase database integration.',
    category: 'Freelance',
    tags: ['HTML', 'Express.js', 'Supabase', 'Vercel'],
    metric: 'Full-Stack Tracking + Vercel',
    image: '/projects/nevermiss_ai.jpg',
    liveUrl: 'https://never-miss-ai-tau.vercel.app',
    githubUrl: 'https://github.com/ARJUN59052/NeverMiss-AI',
  },
  {
    id: 'water-monitoring-dashboard',
    title: 'Water Monitoring Web Dashboard',
    summary:
      'Interactive real-time telemetry console processing live field dataset streams; boosted environmental anomaly detection precision to 96.4% and cut rendering latency by 40%.',
    category: 'Engineering & IoT',
    tags: ['React', 'TypeScript', 'Vite', 'AI APIs'],
    metric: '96.4% Detection • -40% Latency',
    image: '/projects/water_monitoring.jpg',
    liveUrl: 'https://water-monitoring-system-omega.vercel.app',
    githubUrl: 'https://github.com/ARJUN59052/Water-Monitoring-System',
  },
  {
    id: 'sortyx-water-monitor',
    title: 'SortyX-WaterMonitor — Telemetry Console',
    summary:
      'Live SortyX water quality monitoring interface built with TypeScript, Vite, and Gemini API integration for real-time environmental telemetry analytics.',
    category: 'Engineering & IoT',
    tags: ['React', 'TypeScript', 'Vite', 'Gemini API'],
    metric: 'Live Telemetry + AI',
    image: '/projects/sortyx_water_monitor.jpg',
    liveUrl: 'https://sorty-x-water-monitor.vercel.app',
    githubUrl: 'https://github.com/ARJUN59052/SortyX-WaterMonitor',
  },
  {
    id: 'online-biometric-voting',
    title: 'Online Biometric Voting System',
    summary:
      'Fault-tolerant full-stack election portal with optical fingerprint verification, achieving 98.8% authentication accuracy with zero duplicate entries.',
    category: 'Engineering & IoT',
    tags: ['React', 'TypeScript', 'Supabase'],
    metric: '98.8% Accuracy • 0 Duplicates',
    image: '/projects/voting_system.jpg',
    liveUrl: 'https://online-fingerprint-voting-system.vercel.app',
    githubUrl: 'https://github.com/ARJUN59052/Online-fingerprint-voting-system-',
  },
  {
    id: 'sortyx-voice-assistant',
    title: 'SortyX Voice Assistant — AI Receptionist',
    summary:
      'AI-powered receptionist dashboard built with Next.js and Recharts that automates call handling, appointment booking, and live schedule analytics.',
    category: 'Engineering & IoT',
    tags: ['Next.js', 'React', 'TypeScript', 'Recharts'],
    metric: 'AI Voice + Scheduling UI',
    image: '/projects/sortyx_voice_assistant.jpg',
    githubUrl: 'https://github.com/ARJUN59052/sortyx-voice-assistant',
  },
  {
    id: 'ai-chatbot',
    title: 'AI-CHATBOT — Gemini Conversational Assistant',
    summary:
      'Interactive conversational web assistant built with React, Vite, and Google Generative AI SDK for real-time automated query handling.',
    category: 'Engineering & IoT',
    tags: ['React', 'JavaScript', 'Vite', 'Gemini AI'],
    metric: 'Real-Time Conversational AI',
    image: '/projects/ai_chatbot.jpg',
    liveUrl: 'https://ai-chatbot-nine-psi-59.vercel.app',
    githubUrl: 'https://github.com/ARJUN59052/AI-CHATBOT',
  },
  {
    id: 'electronic-freshness-evaluation',
    title: 'Electronic Freshness Evaluation System (Hardware + ML)',
    summary:
      'Multi-gas sensor array calibrated on empirical seafood spoilage readings; Python ML models reached 94.2% accuracy with 3x faster automated scoring.',
    category: 'Engineering & IoT',
    tags: ['Python', 'ML', 'IoT Sensors', 'Embedded C++'],
    metric: '94.2% ML Accuracy • 3x Faster',
    image: '/projects/electronic_nose.jpg',
    githubUrl: 'https://github.com/ARJUN59052',
  },
  {
    id: 'developer-portfolio-repo',
    title: 'Developer Portfolio (GitHub Repository)',
    summary:
      'Personal Software & Systems Engineer portfolio engineered with React, TypeScript, Tailwind CSS, Framer Motion, and Vercel continuous deployment.',
    category: 'Freelance',
    tags: ['React', 'TypeScript', 'Framer Motion', 'Tailwind CSS'],
    metric: 'Open-Source Portfolio',
    image: '/projects/developer_portfolio.jpg',
    liveUrl: 'https://portfolio-seven-cyan-41.vercel.app',
    githubUrl: 'https://github.com/ARJUN59052/Portfolio',
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Software & Hardware Engineer',
    company: 'Sortyx Venture Pvt. Ltd.',
    location: 'Chennai',
    period: 'Jun 2026 – Sep 2026',
    type: 'Full-Time',
    bullets: [
      'Designed low-latency Python RESTful APIs handling 10,000+ daily telemetry requests (<150ms response time).',
      'Programmed edge hardware (ESP32, Raspberry Pi, Jetson Nano) running OpenCV/YOLO models at 30 FPS across 5+ units.',
      'Streamlined hardware-software workflows to hit 99.5% uptime and cut debugging cycles by 35%.',
    ],
  },
  {
    role: 'Full-Stack & Embedded Systems Intern',
    company: 'Sortyx Venture Pvt. Ltd.',
    location: 'Chennai',
    period: 'Mar 2026 – May 2026',
    type: 'Internship',
    bullets: [
      'Built responsive React & Node.js dashboards visualizing live telemetry across 12+ concurrent sensor channels.',
      'Engineered I2C/UART microcontroller-to-cloud protocols reducing packet loss to under 0.2%.',
      'Automated live status alerts for 100% of telemetry boundary triggers.',
    ],
  },
  {
    role: 'Cybersecurity Intern',
    company: 'Retech Solution Pvt. Ltd.',
    location: 'Chennai',
    period: 'Jul 2025',
    type: 'Internship',
    bullets: [
      'Conducted threat modeling and vulnerability assessments across 15+ test network nodes, patching 8 critical risks.',
      'Analyzed digital evidence and cryptographic routines achieving 100% detection on simulated exploits.',
    ],
  },
];

export const SKILLS: SkillCategory[] = [
  {
    category: 'Languages',
    items: ['Python', 'C++', 'C', 'TypeScript', 'JavaScript'],
  },
  {
    category: 'Web & Backend',
    items: ['React', 'Node.js', 'Vite', 'Supabase', 'RESTful APIs', 'Tailwind CSS'],
  },
  {
    category: 'Systems & Embedded',
    items: ['IoT Development', 'ESP32', 'Raspberry Pi', 'Jetson Nano', 'I2C', 'UART'],
  },
  {
    category: 'Data, AI & Security',
    items: ['Computer Networks', 'Cybersecurity', 'Data Structures', 'Applied ML', 'OpenCV/YOLO'],
  },
  {
    category: 'Tools',
    items: ['Git', 'GitHub', 'VS Code', 'Linux/Bash', 'Vercel', 'Adobe Photoshop'],
  },
];

export const EDUCATION = {
  degree: 'B.E. in Computer Science Engineering',
  institution: 'Dhanalakshmi Srinivasan Engineering College, Perambalur',
  period: '2022 – 2026',
};
