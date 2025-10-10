import { SOCIAL_LINKS } from '@/lib/constants';
import { SocialIcon } from './SocialIcon';

export function SocialLinks() {
  return (
    <div className="flex justify-center gap-4 md:gap-6">
      {SOCIAL_LINKS.map((link) => (
        <SocialIcon
          key={link.name}
          icon={link.icon}
          url={link.url}
          ariaLabel={link.ariaLabel}
        />
      ))}
    </div>
  );
}