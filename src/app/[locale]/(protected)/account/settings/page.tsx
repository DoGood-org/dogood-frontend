import { ProfileForm } from '@/components/account/settingsPage/ProfileForm';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { fetchCurrentUser } from '@/facades/accountFacade';
import { fetchUserById } from '@/facades/profileFacade';
import { Metadata } from 'next';
import React, { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.settings',
  });
}

export default async function SettingsPage(): Promise<JSX.Element> {
  const currentUser = await fetchCurrentUser();
  const userId = String(currentUser!.id);
  const user = await fetchUserById(userId);
  return <ProfileForm user={user!} />;
}
