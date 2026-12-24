import { Chat } from '@/components/account/chatPage/Chat';
import { getPrivateMetadata, LocaleProps } from '@/data/metadata';
import { Metadata } from 'next';
import React from 'react';

export async function generateMetadata({
  params,
}: LocaleProps): Promise<Metadata> {
  const { locale } = await params;

  return getPrivateMetadata({
    locale,
    namespace: 'metadata.chat',
  });
}

const ChatPage: React.FC = () => {
  return <Chat />;
};

export default ChatPage;
