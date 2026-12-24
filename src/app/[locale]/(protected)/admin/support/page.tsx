import { Chat } from '@/components/account/chatPage/Chat';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import { JSX } from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.adminSupport',
  });
}

export default async function AdminSupportPage(): Promise<JSX.Element> {
  return <Chat isAdmin={true} className="!py-0 w-full h-full flex flex-col" />;
}
