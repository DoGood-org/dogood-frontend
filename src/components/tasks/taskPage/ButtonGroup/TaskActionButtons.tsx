'use client';

import { Button } from '@/components/ui/Button';
import { DonationModal } from '@/components/ui/modals/DonationModal/DonationModal';
import { useMenuToggle } from '@/hooks/useMenuToggle';
import { useTranslations } from 'next-intl';
import { TaskStatus } from '@/types/tasks.type';
import { useTaskStore } from '@/zustand/stores/taskStore';
import { JSX, useMemo } from 'react';
import { TaskCategoryEnum } from '@/types/createTask.type';
import { isDonationCategory } from '@/utils/isDonationCategory';
import { useRouter } from 'next/navigation';
import { authStore } from '@/zustand/stores/authStore';
import { useAuthModalStore } from '@/zustand/stores/authModalStore';
import { JoinRequestModal } from '../JoinRequestModal';
import { toast } from 'react-toastify';
import { isTaskHost } from '@/utils/isTaskHost';
import { isAdminOrModerator } from '@/lib/getUserRole';

interface TaskActionButtonsProps {
  taskId: string;
  isHost?: boolean;
  taskStatus: TaskStatus;
  className?: string;
  category: TaskCategoryEnum | TaskCategoryEnum[];
}

export const TaskActionButtons = ({
  taskId,
  category,
  isHost = false,
  className = '',
}: TaskActionButtonsProps): JSX.Element => {
  const t = useTranslations('map');
  const tJoin = useTranslations('tasks.joinRequestModal');

  const isJoined = useTaskStore(
    (s) => !!s.tasks.find((task) => task.id === taskId)?.isSelected
  );
  const taskHost = useTaskStore(
    (s) => s.tasks.find((task) => task.id === taskId)?.host
  );
  const joinTask = useTaskStore((s) => s.joinTask);
  const leaveTask = useTaskStore((s) => s.leaveTask);
  const isLoggedIn = authStore((s) => s.isLoggedIn);
  const currentUserId = authStore((s) => s.user?.id);
  const userOrganizations = authStore((s) => s.user?.organizations);
  const openAuthModal = useAuthModalStore((s) => s.open);

  const managedOrganizationIds = useMemo(
    () =>
      (userOrganizations ?? [])
        .filter((org) => !!org.role && isAdminOrModerator(org.role))
        .map((org) => String(org.id)),
    [userOrganizations]
  );

  const isOwnTask =
    isHost || isTaskHost(taskHost, currentUserId, managedOrganizationIds);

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

    if (isOwnTask) {
      toast.info(tJoin('ownTaskError'));
      return;
    }

    if (!isLoggedIn) {
      openAuthModal();
      return;
    }

    try {
      if (isJoined) {
        await leaveTask(taskId);
        toast.info(tJoin('requestCancelled'));
      } else {
        await joinTask(taskId);
        openJoinModal();
      }
    } catch {
      toast.error(tJoin('joinError'));
    }
  };

  const isDonation = isDonationCategory(category);

  const baseButtonClass = `leading-[32px] ${className}`;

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
