import {
  FaCode,
  FaMicrochip,
  FaShieldAlt,
  FaServer,
  FaBrain,
  FaLayerGroup,
} from 'react-icons/fa';
import type { IconType } from 'react-icons';

export interface ServiceItem {
  id: string;
  title: string;
  icon: IconType;
  specialty: string;
  description: string;
  deliverables: string[];
}

const ServicesData: ServiceItem[] = [
  {
    id: 'fullstack',
    title: 'Full-Stack Web & Dashboards',
    icon: FaCode,
    specialty: 'React, TypeScript & Telemetry UI',
    description:
      'Building fast, responsive React & TypeScript web applications, real-time telemetry consoles, and clean Supabase/Node.js backends engineered for scale.',
    deliverables: [
      'Responsive React / Next.js & TypeScript Frontends',
      'Real-Time Sensor & Analytics Dashboards',
      'Supabase & Node.js Backend Integration',
      'Clean Component Architecture & State Management',
    ],
  },
  {
    id: 'iot-edge',
    title: 'IoT & Edge AI Systems',
    icon: FaMicrochip,
    specialty: 'ESP32, Raspberry Pi & Jetson Nano',
    description:
      'Prototyping and deploying embedded hardware pipelines using ESP32, Raspberry Pi, and NVIDIA Jetson Nano with OpenCV/YOLO vision at 30 FPS.',
    deliverables: [
      'ESP32, Raspberry Pi & Jetson Nano Firmware',
      '30 FPS OpenCV & YOLO Edge Vision Inference',
      'Reliable I2C / UART Microcontroller-to-Cloud Sync',
      'Automated Boundary Alerts & Uptime Monitoring',
    ],
  },
  {
    id: 'freelance-security',
    title: 'Freelance Web Builds & Security',
    icon: FaShieldAlt,
    specialty: 'Client Portals & SSL/CSP Hardening',
    description:
      'Delivering end-to-end client websites, custom brand portals, SSL/CSP security hardening, threat assessments, and Core Web Vitals optimization.',
    deliverables: [
      'End-to-End Custom Business & Brand Websites',
      'SSL, CSP & Vulnerability Hardening',
      'SEO Metadata & Fast Vercel Deployments',
      'Custom Calculators, Pre-Order & Booking Flows',
    ],
  },
  {
    id: 'apis',
    title: 'Backend APIs & Cloud Pipelines',
    icon: FaServer,
    specialty: 'Python REST APIs & Telemetry Sync',
    description:
      'Designing low-latency Python RESTful APIs capable of handling 10,000+ daily telemetry requests with sub-150ms response times and 99.5% uptime.',
    deliverables: [
      'High-Throughput Python & Node.js REST APIs',
      'Sub-150ms Telemetry Ingestion & Validation',
      'Relational Database Schema & Auth Policies',
      'Automated Error Handling & Health Telemetry',
    ],
  },
  {
    id: 'applied-ml',
    title: 'Applied ML & Biometrics',
    icon: FaBrain,
    specialty: 'Sensor Classification & Auth Systems',
    description:
      'Training and calibrating Python ML models on real-world multi-sensor datasets and building duplicate-proof biometric verification pipelines.',
    deliverables: [
      'Multi-Sensor Feature Extraction & Classification',
      'Optical Biometric Verification Flows (98.8% Accuracy)',
      'Empirical Model Validation & Scoring Speedups',
      'End-to-End Hardware-to-ML Integration',
    ],
  },
  {
    id: 'product-systems',
    title: 'Unified Software & Systems',
    icon: FaLayerGroup,
    specialty: 'Hardware-to-Browser Ownership',
    description:
      'Bridging physical sensors, edge compute, backend microservices, and interactive browser interfaces into cohesive production systems.',
    deliverables: [
      'Cross-Layer Architecture & Debugging Optimization',
      'Hardware-Software Integration Workflows',
      'Linux / Bash Deployment & Automation Scripts',
      'Maintainable TypeScript & Python Codebases',
    ],
  },
];

export default ServicesData;
