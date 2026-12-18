export type ProjectFilter = 'All' | 'Freelance' | 'Engineering & IoT';

export interface MetricItem {
  value: string;
  label: string;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  icon: 'code' | 'cpu' | 'shield';
}

export interface ProjectItem {
  id: string;
  title: string;
  summary: string;
  category: 'Freelance' | 'Engineering & IoT';
  tags: string[];
  metric: string;
  image?: string;
  liveUrl?: string;
  githubUrl?: string;
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: 'Full-Time' | 'Internship';
  bullets: string[];
}

export interface SkillCategory {
  category: string;
  items: string[];
}
