import type { JSX } from 'react/jsx-runtime';
import type { Tlocale } from '@/types/locale';
import { Metadata } from 'next';
import { fetchOrganizationById } from '@/facades/organizationFacade';
import { OrganizationLayoutServer } from '@/components/organization/OrganizationLayoutServer';
import { getPageMetadata } from '@/data/metadata';

interface Props {
  params: Promise<{ id: string; locale: Tlocale }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, id } = await params;

  const organization = await fetchOrganizationById(id);

  return getPageMetadata({
    locale,
    namespace: 'metadata.organization',
    path: `/organization/${id}`,
    values: {
      name: organization.name,
    },
  });
}

export default async function OrganizationPage({
  params,
}: Props): Promise<JSX.Element> {
  const { id } = await params;

  const organization = await fetchOrganizationById(id);

  return <OrganizationLayoutServer organization={organization} />;
}
