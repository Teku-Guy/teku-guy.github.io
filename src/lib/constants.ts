import type { SocialLink, SkillCategory, NavItem } from '../types/index';

export const SITE_CONFIG = {
  name: 'Gustavo Muratalla',
  title: 'Gustavo Muratalla - Developer & Musician',
  description: 'Full Stack Developer & Musician with 5+ years of experience building elegant web applications.',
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

export const NAV_ITEMS: NavItem[] = [
  { label: 'About', href: '#about' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
  { label: 'Resume', href: '#skills' },
];

export const SKILLS: SkillCategory[] = [
  {
    title: 'Front End Experience',
    skills: [
      'HTML',
      'CSS (Bootstrap, Foundation, Materialize)',
      'JavaScript',
      'jQuery',
      'React.js',
      'Tailwind CSS',
    ],
  },
  {
    title: 'Back End Experience',
    skills: [
      'Node.js',
      'Express.js',
      'MySQL',
      'Sequelize',
      'NoSQL (MongoDB, Mongoose)',
      'Python',
      'RESTful APIs',
      'Handlebars',
    ],
  },
];

export const ABOUT_TEXT = {
  intro: "Hello! My name is Gustavo Muratalla Jr. I have been coding for a solid 5-6 years. I embarked on my coding journey when I was an incoming Freshman in Dos Pueblos High School. I was inspired by a neighborhood friend to pick up coding since I had developed a passion for computers.",
  education: "I decided to expand my knowledge and have attended UCLA Extension Bootcamp to get my certification for Fullstack JavaScript Web Development. Where I was taught the skills required to use the following technologies Laravel, React.js, Handlebars, and Jekyll. Although I may have my Web Development certifications I also proficient in the following programming languages: Java, Python, C#, and Ruby.",
  cta: "Feel Free to check out my projects on my",
} as const;