import { OrgPage } from '@/components/admin/organizations/OrgPage';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminOrganizations',
  });
}

export default function AdminOrganizationPage(): JSX.Element {
  return <OrgPage />;
}
