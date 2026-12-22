import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { getTranslations } from 'next-intl/server';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.verify',
    robots: {
      index: false,
      follow: false,
    },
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
