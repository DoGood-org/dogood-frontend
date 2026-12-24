'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useLocale } from 'next-intl';

import { authStore } from '@/zustand/stores/authStore';
import type { IBannedUser, ICurrentUser } from '@/types';
import { BlockedUserModal } from '../accountPage/BlockedUserModal';

type Props = {
  user: ICurrentUser | null;
  bannedUser?: IBannedUser | null;
  children: React.ReactNode;
};

export const ProtectedLayoutContent = ({
  user,
  children,
  bannedUser,
}: Props): React.JSX.Element | null => {
  const router = useRouter();
  const locale = useLocale();

  const storeUser = authStore((state) => state.user);
  const status = authStore((state) => state.status);

  const [isInitialized, setIsInitialized] = useState(false);

  // Синхронізація користувача із сервера з authStore
  useEffect(() => {
    if (bannedUser) return;

    if (user) {
      authStore.setState({
        user,
        isLoggedIn: true,
        isEmailVerified: user.isEmailVerified,
        status: 'authorized',
      });
    }

    setIsInitialized(true);
  }, [user, bannedUser]);

  // Реакція на втрату авторизації
  useEffect(() => {
    if (!isInitialized || bannedUser) return;

    if (!storeUser || status !== 'authorized') {
      const prefix = locale === 'en' ? '' : `/${locale}`;
      router.replace(`${prefix}/login`);
    }
  }, [isInitialized, storeUser, status, bannedUser, locale, router]);

  const handleCloseBanModal = (): void => {
    authStore.setState({
      user: null,
      isLoggedIn: false,
      isEmailVerified: false,
      status: 'idle',
    });

    const prefix = locale === 'en' ? '' : `/${locale}`;
    router.replace(`${prefix}/login`);
  };

  if (bannedUser) {
    return (
      <BlockedUserModal isOpen={!!bannedUser} setIsOpen={handleCloseBanModal} />
    );
  }

  // Не показуємо приватний контент після втрати авторизації
  if (isInitialized && (!storeUser || status !== 'authorized')) {
    return null;
  }

  return <>{children}</>;
};
