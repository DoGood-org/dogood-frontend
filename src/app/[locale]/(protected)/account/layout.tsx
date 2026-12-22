import { AccountLayoutClient } from '@/components/account/AccountLayout';
import { JSX } from 'react';

export default function AccountLayout({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element {
  return <AccountLayoutClient>{children}</AccountLayoutClient>;
}
