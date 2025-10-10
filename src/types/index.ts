export interface Project {
  id: number;
  name: string;
  description?: string;
  image: string;
  github: string;
  deploy: string;
  tech: string[];
}

export interface SocialLink {
  name: string;
  url: string;
  icon: string;
  ariaLabel: string;
}

export interface SkillCategory {
  title: string;
  skills: string[];
}

export interface NavItem {
  label: string;
  href: string;
}