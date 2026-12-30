import { RequestToResetPageContent } from '@/components/main/auth/RequestResetPageContent';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.resetPassword',
    robots: {
      index: false,
      follow: false,
    },
  });
}

const resetPasswordPage = (): JSX.Element => {
  return <RequestToResetPageContent />;
};

export default resetPasswordPage;
