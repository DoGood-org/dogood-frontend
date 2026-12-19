import React from 'react';
import MdiLinkedin from '@/components/icons/MdiLinkedin';
import RiTwitterXLine from '@/components/icons/RiTwitterXLine';
import IcOutlineFacebook from '@/components/icons/IcOutlineFacebook';
import IcBaselineTelegram from '@/components/icons/IcBaselineTelegram';
import RiInstagramLine from '@/components/icons/RiInstagramLine';

const socialLinks = [
  { icon: MdiLinkedin, url: 'https://www.linkedin.com/company/dogood-impact' },
  { icon: RiTwitterXLine, url: 'https://x.com/DoGoodImpact' },
  { icon: IcOutlineFacebook, url: 'https://www.facebook.com/DoGoodImpact' },
  { icon: IcBaselineTelegram, url: 'https://t.me/DoGoodCommunity' },
  { icon: RiInstagramLine, url: 'https://www.instagram.com/dogoodimpact' },
];

interface SocialLinksProps {
  className?: string;
  iconClassName?: string;
}

export const SocialLinks: React.FC<SocialLinksProps> = ({
  className = '',
  iconClassName = '',
}) => {
  return (
    <ul className={className}>
      {socialLinks.map(({ icon: Icon, url }, index) => (
        <li key={index}>
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block"
          >
            <Icon className={iconClassName} />
          </a>
        </li>
      ))}
    </ul>
  );
};
