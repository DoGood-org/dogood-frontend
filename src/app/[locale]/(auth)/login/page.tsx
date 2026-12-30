import { LoginPageContent } from '@/components/main/auth/LoginPageContent';
import { getPageMetadata } from '@/data/metadata';
import { Metadata } from 'next';
import React from 'react';

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;

  return getPageMetadata({
    locale,
    namespace: 'metadata.login',
    path: '/login',
    noindex: true,
  });
}

const LoginPage: React.FC = () => {
  return <LoginPageContent />;
};

export default LoginPage;
