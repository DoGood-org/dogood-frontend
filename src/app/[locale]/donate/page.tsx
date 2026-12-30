import DonateHero from '@/components/donate/DonateHero';
import DonateSteps from '@/components/donate/DonateSteps';
import WhySupportMatters from '@/components/donate/WhySupportMatters';
import { WhatPeopleSay } from '@/components/ui/globalReviews/WhatPeopleSay';
import { DonateSupportMission } from '@/components/donate/DonateSupportMission';
import { DonationModalSection } from '@/components/donate/DonationModalSection';
import React from 'react';
import { Metadata } from 'next';
import { getPageMetadata, LocaleProps } from '@/data/metadata';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'metadata.donate',
    path: '/donate',
  });
}

const DonatePage: React.FC = () => {
  return (
    <>
      <DonateHero />
      <DonateSteps />
      <DonateSupportMission />
      <WhySupportMatters />
      <WhatPeopleSay />
      <DonationModalSection />
    </>
  );
};

export default DonatePage;
