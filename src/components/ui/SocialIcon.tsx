import { Mail } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterIcon } from './BrandIcons';
import type { BrandIcon } from './BrandIcons';

const ICON_MAP: Record<string, LucideIcon | BrandIcon> = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterIcon,
  mail: Mail,
};

// Stack Overflow icon (not in lucide)
const StackOverflowIcon = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
    <path d="M15 21h-10v-2h10v2zm6-11.665l-1.621-9.335-1.993.346 1.62 9.335 1.994-.346zm-5.964 6.937l-9.746-.975-.186 2.016 9.755.879.177-1.92zm.538-2.587l-9.276-2.608-.526 1.954 9.306 2.5.496-1.846zm1.204-2.413l-8.297-4.864-1.029 1.743 8.298 4.865 1.028-1.744zm1.866-1.467l-5.339-7.829-1.672 1.14 5.339 7.829 1.672-1.14zm-2.644 4.195v8h-12v-8h-2v10h16v-10h-2z" />
  </svg>
);

interface SocialIconProps {
  icon: string;
  url: string;
  ariaLabel: string;
  className?: string;
}

export function SocialIcon({ icon, url, ariaLabel, className = '' }: SocialIconProps) {
  const Icon = ICON_MAP[icon];

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={ariaLabel}
      className={`
        w-12 h-12 
        flex items-center justify-center 
        bg-white/5 border border-border 
        rounded-full 
        hover:bg-white/10 hover:border-border-hover
        transition-all duration-300
        hover:-translate-y-0.5
        hover:shadow-[0_0_20px_rgba(255,255,255,0.2)]
        ${className}
      `}
    >
      {icon === 'stack-overflow' ? (
        <StackOverflowIcon />
      ) : Icon ? (
        <Icon size={20} />
      ) : null}
    </a>
  );
}