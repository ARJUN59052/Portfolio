export interface CertificationItem {
  title: string;
  issuer: string;
  date: string;
  skills: string[];
}

const CertificationsData: CertificationItem[] = [
  {
    title: 'Cyber Security Basics',
    issuer: 'Guvi',
    date: '2025 • Verified',
    skills: ['Threat Modeling', 'Network Defense', 'Security Fundamentals'],
  },
  {
    title: 'Mastering Black Hat Techniques: Hacking & Cyber Security',
    issuer: 'Udemy',
    date: '2025 • Security Pro',
    skills: ['Vulnerability Assessment', 'Exploit Analysis', 'Cryptography'],
  },
  {
    title: 'ADCP — C, C++, Python',
    issuer: 'Cadd Cae Computer',
    date: '2024 • Diploma',
    skills: ['Python', 'C++', 'C Systems Programming'],
  },
  {
    title: 'Cybersecurity Internship Credential',
    issuer: 'Retech Solution Pvt. Ltd.',
    date: 'Jul 2025 • Industry',
    skills: ['15+ Network Nodes', '8 Risks Patched', 'Digital Forensics'],
  },
  {
    title: 'Full-Stack & Embedded Systems',
    issuer: 'Sortyx Venture Pvt. Ltd.',
    date: '2026 • Production',
    skills: ['React & Node.js', 'ESP32 / Jetson', '10,000+ Daily APIs'],
  },
];

export default CertificationsData;
