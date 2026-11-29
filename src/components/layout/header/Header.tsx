'use client';

import { useMediaQuery } from '@/hooks';
import { Container } from '@/components/ui/Container';
import { Logo } from '@/components/ui/Logo';
import { NotificationSidebar } from '@/components/notifications/NotificationSidebar';
import { Navigation } from './Navigation';
import { MobileMenu } from '../mobileMenu/MobileMenu';
import { useAuth } from '@/hooks';
import { useEffect } from 'react';
import { useNotificationStore } from '@/zustand/stores/notificationStore';

export const Header: React.FC = () => {
  const isDesktop = useMediaQuery('(min-width: 1440px)');
  const { isLoggedIn } = useAuth();
  const closeNotifications = useNotificationStore((s) => s.close);

  useEffect(() => {
    if (!isLoggedIn) closeNotifications();
  }, [isLoggedIn, closeNotifications]);

  return (
    <>
      <header className="z-[9990] fixed mx-auto bg-header-bg w-full h-[80px] lg:h-[72px] shadow-xl overflow-visible">
        <Container>
          <div className="flex justify-between items-center py-4 h-[72px]">
            <Logo />
            {isDesktop ? <Navigation /> : <MobileMenu />}
          </div>
        </Container>
      </header>
      {isLoggedIn && <NotificationSidebar />}
    </>
  );
};
