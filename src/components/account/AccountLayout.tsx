'use client';

import { JSX } from 'react';
import { navigationStore } from '@/zustand/stores/navigationStore';
import { authStore } from '@/zustand/stores/authStore';

import { Container } from '@/components/ui/Container';
import { SidebarNavigation } from '@/components/account/navigation/SidebarNavigation';
import { AccountContent } from '@/components/account/accountPage/AccountContent';
import { BottomNavigation } from '@/components/account/navigation/BottomNavigation';

import { navigationPages } from '@/constants/navigationPages';
import { useTranslations } from 'next-intl';

export const AccountLayoutClient = ({
  children,
}: {
  children: React.ReactNode;
}): JSX.Element | null => {
  const user = authStore((state) => state.user);

  const isChatMessageOpen = navigationStore((state) => state.isChatMessageOpen);

  const t = useTranslations('navigation');

  const showBottomNavigation = !isChatMessageOpen;

  // Захист від відображення контенту після втрати авторизації
  if (!user) {
    return null;
  }

  return (
    <Container className="account-layout-container flex flex-col min-h-screen">
      <div className="lg:flex justify-between gap-5">
        <aside className="hidden lg:block min-w-[200px] pr-4 bg-background">
          <SidebarNavigation />
        </aside>

        {children}
      </div>

      <AccountContent user={user} />

      {showBottomNavigation && (
        <BottomNavigation items={navigationPages} translation={t} />
      )}
    </Container>
  );
};
