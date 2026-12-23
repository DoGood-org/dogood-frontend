import { SupportPage } from '@/components/supportPage/SupportPage';
import { getPageMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import React from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'supportPage.supportData',
    path: '/support',
  });
}

const SupportMainPage: React.FC = () => {
  return <SupportPage />;
};

export default SupportMainPage;
