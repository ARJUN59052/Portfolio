import {
  FaPython,
  FaReact,
  FaNodeJs,
  FaGitAlt,
  FaGithub,
  FaLinux,
  FaMicrochip,
  FaShieldAlt,
  FaNetworkWired,
  FaBrain,
  FaCode,
  FaPalette,
} from 'react-icons/fa';
import { IoLogoJavascript } from 'react-icons/io';
import {
  SiTypescript,
  SiCplusplus,
  SiC,
  SiVite,
  SiSupabase,
  SiTailwindcss,
  SiEspressif,
  SiRaspberrypi,
  SiNvidia,
  SiOpencv,
  SiVercel,
} from 'react-icons/si';
import { TbApi, TbBinaryTree, TbCpu } from 'react-icons/tb';
import type { IconType } from 'react-icons';

export interface SkillItem {
  name: string;
  category:
    | 'Languages'
    | 'Web & Backend'
    | 'Systems & Embedded'
    | 'Data, AI & Security'
    | 'Tools';
  icon: IconType;
}

const SkillsData: SkillItem[] = [
  // Languages
  { name: 'Python', category: 'Languages', icon: FaPython },
  { name: 'C++', category: 'Languages', icon: SiCplusplus },
  { name: 'C', category: 'Languages', icon: SiC },
  { name: 'TypeScript', category: 'Languages', icon: SiTypescript },
  { name: 'JavaScript', category: 'Languages', icon: IoLogoJavascript },

  // Web & Backend
  { name: 'React', category: 'Web & Backend', icon: FaReact },
  { name: 'Node.js', category: 'Web & Backend', icon: FaNodeJs },
  { name: 'Vite', category: 'Web & Backend', icon: SiVite },
  { name: 'Supabase', category: 'Web & Backend', icon: SiSupabase },
  { name: 'RESTful APIs', category: 'Web & Backend', icon: TbApi },
  { name: 'Tailwind CSS', category: 'Web & Backend', icon: SiTailwindcss },

  // Systems & Embedded
  { name: 'IoT Development', category: 'Systems & Embedded', icon: FaMicrochip },
  { name: 'ESP32', category: 'Systems & Embedded', icon: SiEspressif },
  { name: 'Raspberry Pi', category: 'Systems & Embedded', icon: SiRaspberrypi },
  { name: 'Jetson Nano', category: 'Systems & Embedded', icon: SiNvidia },
  { name: 'I2C', category: 'Systems & Embedded', icon: TbCpu },
  { name: 'UART', category: 'Systems & Embedded', icon: TbCpu },

  // Data, AI & Security
  { name: 'Computer Networks', category: 'Data, AI & Security', icon: FaNetworkWired },
  { name: 'Cybersecurity', category: 'Data, AI & Security', icon: FaShieldAlt },
  { name: 'Data Structures', category: 'Data, AI & Security', icon: TbBinaryTree },
  { name: 'Applied ML', category: 'Data, AI & Security', icon: FaBrain },
  { name: 'OpenCV / YOLO', category: 'Data, AI & Security', icon: SiOpencv },

  // Tools
  { name: 'Git', category: 'Tools', icon: FaGitAlt },
  { name: 'GitHub', category: 'Tools', icon: FaGithub },
  { name: 'VS Code', category: 'Tools', icon: FaCode },
  { name: 'Linux / Bash', category: 'Tools', icon: FaLinux },
  { name: 'Vercel', category: 'Tools', icon: SiVercel },
  { name: 'Adobe Photoshop', category: 'Tools', icon: FaPalette },
];

export default SkillsData;
