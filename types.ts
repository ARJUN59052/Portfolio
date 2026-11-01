
export interface SkillCategory {
  category: string;
  items: string[];
  icon?: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  category: 'AI & ML' | 'AI & IoT' | 'AI & Automation' | 'AI & Data Science' | 'Full-Stack';
  tags: string[];
  status?: string;
  image?: string;
  repo?: string;
  demo?: string;
  highlights?: string[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  period: string;
  location?: string;
  type?: string;
  highlights: { title?: string; text: string }[];
  techStack?: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  icon: string;
  isActive?: boolean;
  specifications?: string[];
  technologies?: string[];
  deliverables?: string[];
}

export interface Certificate {
  name: string;
  issuer: string;
  date?: string;
  badge?: string;
}

export interface Achievement {
  title: string;
  subtitle: string;
  description: string;
  badge: string;
  date?: string;
}