import { Account } from '@/components/account/accountPage/Account';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { fetchCurrentUser } from '@/facades/accountFacade';
import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.account',
  });
}

export default async function AccountPage(): Promise<JSX.Element> {
  const user = await fetchCurrentUser();

  if (!user) {
    redirect('/login');
  }

  return <Account user={user} />;
}
