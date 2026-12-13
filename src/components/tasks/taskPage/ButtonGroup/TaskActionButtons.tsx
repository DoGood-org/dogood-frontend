'use client';

import { Button } from '@/components/ui/Button';
import { DonationModal } from '@/components/ui/modals/DonationModal/DonationModal';
import { useMenuToggle } from '@/hooks/useMenuToggle';
import { useTranslations } from 'next-intl';
import { TaskStatus } from '@/types/tasks.type';
import { useTaskStore } from '@/zustand/stores/taskStore';
import { JSX } from 'react';
import { TaskCategoryEnum } from '@/types/createTask.type';
import { isDonationCategory } from '@/utils/isDonationCategory';
import { useRouter } from 'next/navigation';
import { authStore } from '@/zustand/stores/authStore';
import { useAuthModalStore } from '@/zustand/stores/authModalStore';
import { JoinRequestModal } from '../JoinRequestModal';

interface TaskActionButtonsProps {
  taskId: string;
  isHost: boolean;
  taskStatus: TaskStatus;
  className?: string;
  category: TaskCategoryEnum | TaskCategoryEnum[];
}

export const TaskActionButtons = ({
  taskId,
  category,
  isHost,
  className = '',
}: TaskActionButtonsProps): JSX.Element | null => {
  const t = useTranslations('map');

  const isJoined = useTaskStore(
    (s) => !!s.tasks.find((task) => task.id === taskId)?.isSelected
  );
  const joinTask = useTaskStore((s) => s.joinTask);
  const leaveTask = useTaskStore((s) => s.leaveTask);
  const isLoggedIn = authStore((s) => s.isLoggedIn);
  const openAuthModal = useAuthModalStore((s) => s.open);

  const router = useRouter();

  const {
    isOpen: isModalOpen,
    openMenu: openModal,
    closeMenu: closeModal,
  } = useMenuToggle();

  const {
    isOpen: isJoinModalOpen,
    openMenu: openJoinModal,
    closeMenu: closeJoinModal,
  } = useMenuToggle();

  const handleJoinToggle = async (e: React.MouseEvent): Promise<void> => {
    e.stopPropagation();

    if (!isLoggedIn) {
      openAuthModal();
      return;
    }

    if (isJoined) {
      leaveTask(taskId);
      return;
    }

    try {
      await joinTask(taskId);
      openJoinModal();
    } catch {
      // TODO: показати помилку, модалку не відкривати
    }
  };

  const isDonation = isDonationCategory(category);

  const baseButtonClass = `leading-[32px] ${className}`;

  if (isHost && !isDonation) {
    return null;
  }

  return (
    <div
      className="flex w-full justify-between gap-2 mt-4"
      onClick={(e) => e.stopPropagation()}
    >
      {isDonation ? (
        <Button
          variant="primary"
          onClick={(e) => {
            e.stopPropagation();
            openModal();
          }}
          className={`${baseButtonClass} text-white shrink-0 min-w-[114px] py-3 px-4`}
          size="lg"
        >
          {t('donateBtn')}
        </Button>
      ) : (
        <Button
          variant="primary"
          onClick={handleJoinToggle}
          className={`${baseButtonClass} text-white shrink-0 min-w-[114px] py-3 px-4`}
          size="lg"
        >
          {isJoined ? t('joined') : t('join')}
        </Button>
      )}

      <Button
        variant="secondary"
        className={`${baseButtonClass} shrink-0 px-4 py-2`}
        size="lg"
        onClick={() => router.push(`/tasks/${taskId}`)}
      >
        {t('seeMoreBtn')}
      </Button>

      {isDonation ? (
        <DonationModal isOpen={isModalOpen} onClose={closeModal} />
      ) : (
        <JoinRequestModal isOpen={isJoinModalOpen} onClose={closeJoinModal} />
      )}
    </div>
  );
};
