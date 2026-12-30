import { ProfileMapSection } from '@/components/main/map/profileMap/ProfileMapSection';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import React from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.map',
  });
}

const MapPage: React.FC = () => {
  return <ProfileMapSection />;
};

export default MapPage;
