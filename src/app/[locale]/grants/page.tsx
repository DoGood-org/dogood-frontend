import { GrantsPage } from '@/components/grantsPage/GrantsPage';
import { getPageMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import React from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'grantsPage.grantsData',
    path: '/grants',
  });
}

const GrantsMainPage: React.FC = () => {
  return <GrantsPage />;
};
export default GrantsMainPage;
