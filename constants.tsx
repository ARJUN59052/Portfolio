import { SkillCategory, Project, ExperienceItem, ServiceItem, Certificate, Achievement } from './types';

export const PERSONAL_INFO = {
  name: 'Arjun GS',
  title: 'Software & Systems Engineer | Computer Science Graduate',
  headlineName: 'Arjun GS',
  dynamicRole: 'Software & Systems Engineer',
  tagline:
    'Computer Science Engineering graduate with hands-on experience in full-stack web development, backend API architecture, embedded IoT systems, cybersecurity, and data analysis.',
  location: 'Chennai, India',
  availability: 'Open to Roles & Opportunities',
  educationPill: 'B.E. in Computer Science Engineering',
  email: 'dhiyaarjun073@gmail.com',
  phone: '+91 8122129005',
  whatsapp: 'https://wa.me/918122129005',
  objective:
    'Computer Science Engineering graduate with hands-on experience in full-stack web development, backend API architecture, embedded IoT systems, cybersecurity, and data analysis. Experienced in engineering scalable web applications, optimizing edge AI models, and implementing robust digital security mechanisms to deliver end-to-end software solutions.',
};

export const SERVICES: ServiceItem[] = [
  {
    id: 'ml',
    title: 'Machine Learning',
    subtitle: 'Predictive Models & Pipelines',
    description:
      'Architecting end-to-end ML pipelines, feature engineering, and high-accuracy classification algorithms for real-world sensor data.',
    icon: 'brain',
    isActive: false,
    specifications: [
      'Multi-Sensor Signal Processing & Noise Filtering Pipelines',
      'Gas Volatile Classification Algorithms with Custom Feature Extraction',
      'Model Precision Optimization & Cross-Validation Benchmarks',
      'Scikit-Learn, PyTorch & OpenCV Deep Model Integration',
      'Real-Time Telemetry Data Ingestion and Inference Pipelines'
    ],
    technologies: ['Python', 'PyTorch', 'Scikit-Learn', 'OpenCV', 'Pandas', 'NumPy', 'SciPy'],
    deliverables: [
      'Trained ML Classification Models with >95% Benchmark Accuracy',
      'Automated Data Preprocessing & Feature Extraction Scripts',
      'Production-Ready Model Artifacts (.pkl / .onnx / .engine)'
    ]
  },
  {
    id: 'web',
    title: 'Web Development',
    subtitle: 'Full-Stack & High-Speed APIs',
    description:
      'Building responsive React & Next.js user interfaces backed by robust RESTful FastAPI/Node.js microservices and Supabase integration.',
    icon: 'code',
    isActive: false,
    specifications: [
      'High-Throughput Asynchronous FastAPI & Node.js Microservices',
      'Modern Single Page & Server-Rendered React / Next.js Applications',
      'Real-Time WebSocket & Telemetry Streaming Dashboards',
      'Supabase Database Schema Design, Row-Level Security & Auth',
      'Hardware-Software API Gateways for Live Sensor Monitoring'
    ],
    technologies: ['React', 'Next.js', 'TypeScript', 'FastAPI', 'Node.js', 'Tailwind CSS', 'Supabase', 'PostgreSQL'],
    deliverables: [
      'Fully Responsive Modern Web Application Codebase',
      'Documented OpenAPI / Swagger RESTful Endpoints',
      'Production Deployment Setup with CI/CD Pipeline Support'
    ]
  },
  {
    id: 'edu',
    title: 'Education & Guidance',
    subtitle: 'Technical Mentorship & Roadmaps',
    description:
      'Providing technical direction, structured AI learning roadmaps, and hands-on cybersecurity guidance for engineering teams.',
    icon: 'graduationCap',
    isActive: false,
    specifications: [
      'Custom Deep Learning & Computer Vision Curriculum Development',
      'Cybersecurity Threat Assessment Workshops & Digital Forensics',
      'Hands-On Microcontroller & Edge AI Hardware Labs (Jetson, ESP32)',
      '1-on-1 Code Audits, Architecture Reviews & Best Practices',
      'Career Development Guidance for Aspiring AI Developers'
    ],
    technologies: ['AI Roadmaps', 'Cybersecurity', 'Edge Hardware Labs', 'Python & C++', 'Code Audits'],
    deliverables: [
      'Structured Learning Schedules & Hands-On Project Repositories',
      'Security Threat Mitigation Checklists & Forensic Guidelines',
      'Architectural Blueprint Reviews & Performance Optimization Strategies'
    ]
  },
  {
    id: 'genai',
    title: 'Generative AI & LLM Engineering',
    subtitle: 'Autonomous Agents & RAG',
    description:
      'Engineering autonomous AI agent workflows, Retrieval-Augmented Generation (RAG), and custom LLM tool-calling integrations.',
    icon: 'sparkles',
    isActive: true, // Highlighted card in Miles Morales Red!
    specifications: [
      'Autonomous Multi-Agent Systems & Tool-Calling Workflows',
      'Vector Database Setup (ChromaDB, PGVector) for Dynamic RAG',
      'Prompt Engineering & Context Window Optimization',
      'Function Calling & Custom Agentic Tool Integrations',
      'Structured JSON & Schema-Enforced LLM Output Extraction'
    ],
    technologies: ['Gemini API', 'LangChain', 'LlamaIndex', 'FastAPI', 'Vector DBs', 'Python', 'TypeScript'],
    deliverables: [
      'Production Autonomous Agent Workflows with Exception Handling',
      'RAG Knowledge Retrieval Pipeline connected to Custom Data',
      'Schema-Validated Agent Tool Registries & Test Suites'
    ]
  },
];

export const SKILLS: SkillCategory[] = [
  {
    category: 'Programming Languages',
    items: ['Python', 'C++', 'C', 'TypeScript', 'JavaScript'],
    icon: 'code',
  },
  {
    category: 'Web & Backend Tech',
    items: ['React', 'Node.js', 'Vite', 'Supabase', 'RESTful APIs'],
    icon: 'layers',
  },
  {
    category: 'Systems & Embedded',
    items: ['IoT Development', 'Microcontrollers', 'ESP32', 'Raspberry Pi', 'Jetson Nano', 'I2C'],
    icon: 'cpu',
  },
  {
    category: 'Data & Core CS',
    items: ['Computer Networks', 'Cybersecurity', 'Data Structures', 'Applied ML', 'Computer Vision'],
    icon: 'shield',
  },
  {
    category: 'Tools & Utilities',
    items: ['Git', 'GitHub', 'VS Code', 'Linux/Bash', 'Adobe Photoshop', 'MS Office'],
    icon: 'terminal',
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'electronic-nose',
    title: 'Electronic Nose for Evaluating Seafood Freshness Using Machine Learning',
    description:
      'Designed and built an electronic nose system that processes volatile gas sensor array data to automate seafood freshness evaluation. Applied machine learning classification algorithms to extract key features from sensors and predict precise quality levels.',
    category: 'AI & ML',
    tags: ['Machine Learning', 'Python', 'Data Science', 'Gas Sensors', 'Edge AI', 'Scikit-Learn'],
    status: 'Featured AI System',
    image: '/projects/electronic_nose.jpg',
    repo: 'https://github.com/ARJUN59052',
    demo: 'https://github.com/ARJUN59052',
    highlights: [
      'Processed volatile gas sensor array telemetry for automated freshness classification',
      'Applied ML classification models for key feature extraction & real-time predictions',
      'Leveraged Python data science stack (Pandas, NumPy, Scikit-Learn) for validation',
    ],
  },
  {
    id: 'ai-chatbot',
    title: 'AI-CHATBOT – Intelligent Conversational Assistant',
    description:
      'Developed an interactive conversational chatbot to automate user interactions and provide real-time responses. Applied Natural Language Processing (NLP) techniques for text preprocessing, intent recognition, and structured fallback dialogue logic.',
    category: 'AI & Automation',
    tags: ['JavaScript', 'Python', 'NLP', 'Conversational AI', 'Automation', 'Intent Recognition'],
    status: 'Conversational AI',
    image: '/projects/bag_bot.jpg',
    repo: 'https://github.com/ARJUN59052/AI-CHATBOT',
    demo: 'https://github.com/ARJUN59052/AI-CHATBOT',
    highlights: [
      'Developed interactive chatbot automating user queries with real-time response generation',
      'Applied Natural Language Processing (NLP) for text preprocessing & intent classification',
      'Designed responsive conversation flow architecture with dynamic fallback handling',
    ],
  },
  {
    id: 'water-monitoring',
    title: 'Water Monitoring System',
    description:
      'Designed and developed an interactive telemetry dashboard to monitor real-time sensor metrics and track environmental quality. Implemented core application logic and workflows to visualize critical data metrics efficiently.',
    category: 'AI & IoT',
    tags: ['React', 'TypeScript', 'Vite', 'Gemini API', 'Environmental Telemetry', 'Tailwind CSS'],
    status: 'Real-Time Dashboard',
    image: '/projects/water_monitoring.jpg',
    repo: 'https://github.com/ARJUN59052/Water-Monitoring-System',
    demo: 'https://github.com/ARJUN59052/Water-Monitoring-System',
    highlights: [
      'Interactive real-time environmental telemetry monitoring dashboard',
      'Integrated Gemini API for intelligent metric analysis and insights',
      'High-speed React + TypeScript + Vite architecture with custom UI',
    ],
  },
  {
    id: 'fingerprint-voting',
    title: 'Online Fingerprint Voting System',
    description:
      'Designed an online voting system with fingerprint biometric authentication to ensure election security and prevent duplicate votes. Built interactive dashboards for real-time poll creation, candidate management, and live election results tracking.',
    category: 'Full-Stack',
    tags: ['React', 'TypeScript', 'Supabase', 'Cyber Security', 'Biometrics', 'Node.js'],
    status: 'Full-Stack Platform',
    image: '/projects/voting_system.jpg',
    repo: 'https://github.com/ARJUN59052/Online-fingerprint-voting-system-',
    demo: 'https://github.com/ARJUN59052/Online-fingerprint-voting-system-',
    highlights: [
      'Biometric fingerprint verification for tamper-proof election security',
      'Real-time poll creation, candidate management, and live election tallying',
      'Supabase database integration with encrypted authentication handlers',
    ],
  },
  {
    id: 'threat-forensics',
    title: 'Autonomous Cybersecurity Threat Assessment & Digital Forensics',
    description:
      'Executed hands-on threat assessments, risk analysis, image analysis, and geolocation mapping to extract investigative evidence and harden infrastructure against vulnerabilities.',
    category: 'AI & Automation',
    tags: ['Cyber Security', 'Threat Assessment', 'Digital Forensics', 'Cryptography', 'Python'],
    status: 'Security Pipeline',
    image: '/projects/cyber_security.jpg',
    repo: 'https://github.com/ARJUN59052',
    demo: 'https://github.com/ARJUN59052',
    highlights: [
      'Conducted threat assessment & risk mapping across network surfaces',
      'Digital forensics evidence extraction with geolocation mapping',
      'Cryptographic enforcement and system protection mechanisms',
    ],
  },
  {
    id: 'edge-cv-infer',
    title: 'Edge Computer Vision & Multi-Device Telemetry Inference',
    description:
      'Architected, trained, and fine-tuned Computer Vision models (OpenCV, YOLO, Python) deployed on microcontrollers and edge hardware including ESP32, Raspberry Pi, and NVIDIA Jetson Nano.',
    category: 'AI & Data Science',
    tags: ['OpenCV', 'YOLO', 'Python', 'NVIDIA Jetson', 'ESP32', 'Raspberry Pi', 'I2C'],
    status: 'Edge AI Suite',
    image: '/projects/edge_cv.jpg',
    repo: 'https://github.com/ARJUN59052',
    demo: 'https://github.com/ARJUN59052',
    highlights: [
      'Trained and optimized YOLO & OpenCV models for edge hardware',
      'Low-latency model inference on Jetson Nano, Raspberry Pi & ESP32',
      'Real-time REST APIs & live telemetry monitoring dashboards',
    ],
  },
];

export const EXPERIENCE: ExperienceItem[] = [
  {
    role: 'Software & Hardware Engineer',
    company: 'Sortyx Venture Pvt. Ltd.',
    location: 'Chennai',
    period: 'Jun 2026 – Sep 2026',
    type: 'Full-Time',
    highlights: [
      {
        title: 'Backend & API Architecture',
        text: 'Designed and deployed low-latency Python RESTful APIs and data pipelines handling 10,000+ daily telemetry requests with sub-150ms response times for real-time web monitoring.',
      },
      {
        title: 'Edge Systems & Computer Vision',
        text: 'Programmed embedded edge hardware (ESP32, Raspberry Pi, Jetson Nano) running OpenCV/YOLO models, achieving 30 FPS processing rates across 5+ deployed sensor units.',
      },
      {
        title: 'Production & Optimization',
        text: 'Streamlined hardware-software workflows to achieve 99.5% system uptime and reduced debugging cycles by 35% across production deployments.',
      },
    ],
    techStack: ['Python', 'RESTful APIs', 'ESP32', 'Raspberry Pi', 'Jetson Nano', 'OpenCV', 'YOLO', 'Telemetry', 'Linux/Bash'],
  },
  {
    role: 'Full-Stack & Embedded Systems Intern',
    company: 'Sortyx Venture Pvt. Ltd.',
    location: 'Chennai',
    period: 'Mar 2026 – May 2026',
    type: 'Internship',
    highlights: [
      {
        title: 'Full-Stack Dashboards',
        text: 'Developed responsive web dashboards using React & Node.js to visualize live telemetry streams across 12+ concurrent sensor channels with <200ms latency.',
      },
      {
        title: 'Hardware Integration',
        text: 'Architected reliable micro-controller-to-cloud protocols (I2C, UART), reducing packet loss rates to under 0.2% over 100+ hours of continuous transmission.',
      },
      {
        title: 'End-to-End Tracking',
        text: 'Interfaced physical IoT nodes with web portals, triggering automated real-time alerts for 100% of telemetry boundary events across 500+ testing cycles.',
      },
    ],
    techStack: ['React', 'Node.js', 'Vite', 'I2C Protocols', 'UART', 'IoT Development', 'Sensor Telemetry'],
  },
  {
    role: 'Cybersecurity Intern',
    company: 'Retech Solution Pvt. Ltd.',
    location: 'Chennai',
    period: 'Jul 2025',
    type: 'Internship',
    highlights: [
      {
        title: 'Security & Risk Assessment',
        text: 'Conducted threat modeling and vulnerability assessments across 15+ test network nodes, identifying and patching 8 critical security risks.',
      },
      {
        title: 'Digital Forensics & Tools',
        text: 'Analyzed digital evidence files and cryptographic routines using specialized forensic frameworks, achieving 100% detection rate on simulated exploit vectors.',
      },
    ],
    techStack: ['Cybersecurity', 'Threat Modeling', 'Vulnerability Assessment', 'Digital Forensics', 'Cryptography', 'Network Security'],
  },
];

export const EDUCATION = {
  degree: 'B.E. in Computer Science Engineering',
  institution: 'Dhanalakshmi Srinivasan Engineering College, Perambalur',
  period: '2022 – 2026',
  badge: 'GRADUATE 2026',
};

export const CERTIFICATES: Certificate[] = [
  { name: 'Cyber Security Basics', issuer: 'Guvi', date: '2025', badge: 'VERIFIED' },
  { name: 'Mastering Black Hat Techniques: Guide to Hacking & Cyber Security', issuer: 'Udemy', date: '2025', badge: 'SECURITY PRO' },
  { name: 'ADCP - C, C++, Python', issuer: 'Cadd Cae Computer', date: '2024', badge: 'DIPLOMA' },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    title: 'Edge AI Hardware Deployment',
    subtitle: 'NVIDIA Jetson & ESP32 Integration',
    description: 'Successfully engineered low-latency YOLO models operating on edge compute hardware with real-time sensor feedback.',
    badge: 'EDGE AI MILESTONE',
    date: '2026',
  },
  {
    title: 'Electronic Nose Freshness Evaluator',
    subtitle: 'Machine Learning Patent/Project',
    description: 'Engineered sensor array ML model achieving high precision seafood freshness classification based on volatile gas signatures.',
    badge: 'ML INNOVATION',
    date: '2026',
  },
  {
    title: 'Biometric Voting Platform',
    subtitle: 'Full-Stack Supabase Security System',
    description: 'Constructed duplicate-proof election voting system integrated with fingerprint authentication and telemetry dashboard.',
    badge: 'CYBERSECURITY MVP',
    date: '2025',
  },
];

export const SOCIAL_LINKS = {
  github: 'https://github.com/ARJUN59052',
  linkedin: 'https://www.linkedin.com/in/arjun-kumar-763bb6225',
  whatsapp: 'https://wa.me/918122129005',
  email: 'mailto:dhiyaarjun073@gmail.com',
  phone: '+91 8122129005',
};
