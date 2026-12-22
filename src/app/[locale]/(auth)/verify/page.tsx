import { getPageMetadata } from '@/data/metadata';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { JSX } from 'react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'metadata.verify',
    path: '/verify',
    noindex: true,
  });
}

const verificationPage = async (): Promise<JSX.Element> => {
  const t = await getTranslations('metadata.verify');
  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('description')}</p>
    </>
  );
};

export default verificationPage;
