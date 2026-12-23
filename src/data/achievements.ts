export interface AchievementItem {
  id: string;
  type: string;
  title: string;
  organization: string;
  badge: string;
  summary: string;
  details: string[];
  link?: string;
}

const AchievementsData: AchievementItem[] = [
  {
    id: 'edge-ai-deployment',
    type: 'Engineering Milestone',
    title: 'Edge AI Hardware & 30 FPS Vision Pipeline',
    organization: 'Sortyx Venture Pvt. Ltd. — Chennai',
    badge: '99.5% Uptime',
    summary:
      'Engineered production-grade OpenCV/YOLO edge vision pipelines across 5+ ESP32, Raspberry Pi, and NVIDIA Jetson Nano units.',
    details: [
      'Sustained 30 FPS real-time edge inference across 5+ field-deployed compute nodes.',
      'Designed low-latency Python REST APIs serving 10,000+ daily telemetry requests under 150ms.',
      'Streamlined hardware-software debugging workflows, cutting cycle time by 35% and achieving 99.5% uptime.',
    ],
  },
  {
    id: 'electronic-nose-ml',
    type: 'Hardware + ML Research',
    title: 'Electronic Freshness Evaluation System',
    organization: 'DSEC Perambalur — Capstone System',
    badge: '94.2% Accuracy',
    summary:
      'Built a multi-gas sensor array paired with Python ML classification models for automated seafood spoilage grading.',
    details: [
      'Calibrated multi-gas volatile compound readings on empirical seafood freshness datasets.',
      'Trained Python ML classifiers achieving 94.2% prediction accuracy with 3x faster automated scoring.',
      'Bridged embedded C++ microcontroller acquisition directly into automated validation scripts.',
    ],
  },
  {
    id: 'biometric-voting-mvp',
    type: 'Full-Stack Security',
    title: 'Duplicate-Proof Biometric Voting Portal',
    organization: 'Applied Security & Full-Stack Build',
    badge: '98.8% Auth Accuracy',
    summary:
      'Constructed a fault-tolerant election platform combining optical fingerprint verification with live Supabase tallying.',
    details: [
      'Integrated optical fingerprint verification achieving 98.8% authentication accuracy with zero duplicate votes.',
      'Built real-time poll creation, candidate management, and live election telemetry dashboards.',
      'Deployed live on Vercel backed by Supabase encrypted authentication and database rules.',
    ],
    link: 'https://online-fingerprint-voting-system.vercel.app',
  },
];

export default AchievementsData;
