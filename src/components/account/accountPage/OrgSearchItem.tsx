import { useRouter } from '@/i18n/navigation';
import { OrganizationDetailedProps } from '@/types';
import { useLocale } from 'next-intl';
import Image from 'next/image';
import { JSX } from 'react';

export const OrgSearchItem = ({
  organization,
}: {
  organization: OrganizationDetailedProps;
}): JSX.Element => {
  const router = useRouter();
  const locale = useLocale();
  return (
    <>
      <div
        className="relative w-15 h-15 shrink-0"
        onClick={() => router.push(`${locale}/organization/${organization.id}`)}
      >
        <Image
          alt={organization.name}
          src={
            organization.avatar ? organization.avatar : '/account/avatar.png'
          }
          fill
          sizes="60px"
          className="object-cover rounded-md"
        />
      </div>
      <span className="flex-1">{organization.name}</span>
    </>
  );
};
