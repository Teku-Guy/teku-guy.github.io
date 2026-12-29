import type { SocialLink, SkillCategory, NavItem } from '../types/index';

export const SITE_CONFIG = {
  name: 'Gustavo Muratalla',
  title: 'Gustavo Muratalla · Hardware to Embedded Software',
  description:
    'Manufacturing professional at RTX studying Computer Science, headed for embedded and real-time software in aerospace and defense.',
  jobTitle: 'Manufacturing Technician & Computer Science Student',
  tagline:
    'Manufacturing professional at RTX, studying Computer Science. Headed for embedded and real-time software in aerospace and defense.',
  proof: ['C / C++', 'J-STD certified'],
  location: 'Santa Barbara, CA',
  email: 'gusmuratalla@gmail.com',
  domain: 'muratalla.me',
} as const;

export const SOCIAL_LINKS: SocialLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/teku-guy',
    icon: 'github',
    ariaLabel: 'Visit GitHub profile',
  },
  {
    name: 'LinkedIn',
    url: 'https://www.linkedin.com/in/gustavo-muratalla/',
    icon: 'linkedin',
    ariaLabel: 'Visit LinkedIn profile',
  },
  {
    name: 'Twitter',
    url: 'https://twitter.com/teku_guy',
    icon: 'twitter',
    ariaLabel: 'Visit Twitter profile',
  },
  {
    name: 'Stack Overflow',
    url: 'https://stackoverflow.com/users/5813202/gustavo-muratalla',
    icon: 'stack-overflow',
    ariaLabel: 'Visit Stack Overflow profile',
  },
  {
    name: 'Email',
    url: `mailto:${SITE_CONFIG.email}`,
    icon: 'mail',
    ariaLabel: 'Send email',
  },
];

// Sections of the home page, in order. `id` is the anchor.
export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Work', href: '#work' },
  { label: 'Blog', href: '#writing' },
];

// Honest proficiency levels: do not inflate.
export const SKILLS: SkillCategory[] = [
  {
    title: 'Languages',
    skills: ['TypeScript', 'Java', 'C/C++', 'Assembly', 'Python',  'SQL', 'Rust', 'Go'],
  },
  {
    title: 'Tools',
    skills: ['Git / GitHub', 'Linux / Unix', 'Docker', 'Vim/Terminal','VS Code', 'PlatformIO / ESP-IDF', 'Embedded debugging and test tools'],
  },
  {
    title: 'Web',
    skills: ['Node.js', 'PostgreSQL', 'React.js', 'TailwindCSS', 'REST API','Next.js', 'Vue.js','HTML/CSS', 'MongoDB', 'MySQL','Express', 'GraphQL'],
  },
];

export const ABOUT_TEXT = {
  statement: 'I went from building the hardware that shapes sound to learning to program the hardware that runs systems.',
  paragraphs: [
    'I started on an assembly line at Seymour Duncan, building guitar pickups. I learned to solder there, went on to lead a production team of 10–20, then moved into quality assurance, testing and repairing circuit boards.',
    'Today I work in manufacturing at RTX and study Computer Science at Santa Barbara City College, with C as my main language. The hardware years are the foundation: I have built the kind of systems I want to write software for.',
    'Next is embedded and real-time software for aerospace and defense. I work in English and Spanish.',
  ],
} as const;
