import { Privacy } from '@/components/privacy/Privacy';
import { getPageMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import React from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'matadata.privacy',
    path: '/privacy',
  });
}

const PrivacyPage: React.FC = () => {
  return <Privacy />;
};

export default PrivacyPage;
