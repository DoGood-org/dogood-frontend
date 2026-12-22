import { RequestToResetPageContent } from '@/components/main/auth/RequestResetPageContent';
import { getPageMetadata } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'metadata.resetPassword',
    path: '/reset-password',
    noindex: true,
  });
}

const resetPasswordPage = (): JSX.Element => {
  return <RequestToResetPageContent />;
};

export default resetPasswordPage;
